import { API_BASE_URL, REQUEST_TIMEOUT_MS } from "../config";

async function request(path, options = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {})
      }
    });

    let result;
    try {
      result = await response.json();
    } catch {
      throw new Error("Respons server tidak dapat dibaca.");
    }

    if (!response.ok) {
      throw new Error(result.message || `Permintaan gagal (${response.status})`);
    }

    return result.data;
  } catch (err) {
    if (err.name === "AbortError") {
      throw new Error("Koneksi ke server melebihi batas waktu. Pastikan backend sedang berjalan.");
    }
    if (err instanceof TypeError) {
      throw new Error("Tidak dapat terhubung ke server. Periksa IP di config.js dan koneksi jaringan.");
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

export function getLayanan(params = {}) {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, val]) => {
    if (val !== undefined && val !== null && String(val).trim() !== "") {
      searchParams.append(key, String(val).trim());
    }
  });
  const queryString = searchParams.toString();
  return request(`/layanan${queryString ? `?${queryString}` : ""}`);
}

export const getLayananById = (id) => request(`/layanan/${id}`);

export const tambahLayanan = (data) =>
  request("/layanan", {
    method: "POST",
    body: JSON.stringify(data)
  });

export const ubahLayanan = (id, data) =>
  request(`/layanan/${id}`, {
    method: "PUT",
    body: JSON.stringify(data)
  });

export const hapusLayanan = (id) =>
  request(`/layanan/${id}`, {
    method: "DELETE"
  });