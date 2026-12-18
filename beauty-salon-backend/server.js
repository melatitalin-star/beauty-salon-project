const express = require("express");
const cors = require("cors");
const { createClient } = require("@supabase/supabase-js");

const app = express();
const PORT = process.env.PORT || 3000;

const SUPABASE_URL =
  process.env.SUPABASE_URL || "https://poawonqgyjatxuyzdtve.supabase.co";
const SUPABASE_KEY =
  process.env.SUPABASE_KEY ||
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  "";

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error("SUPABASE_URL atau SUPABASE_KEY belum diatur.");
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

app.use(cors());
app.use(express.json({ limit: "1mb" }));

function validasi(body) {
  const { nama_layanan, kategori, deskripsi, harga, durasi, status } = body || {};

  if (typeof nama_layanan !== "string" || !nama_layanan.trim()) {
    return "Nama layanan wajib diisi.";
  }
  if (nama_layanan.trim().length > 100) {
    return "Nama layanan maksimal 100 karakter.";
  }
  if (typeof kategori !== "string" || !kategori.trim()) {
    return "Kategori layanan wajib diisi.";
  }
  if (typeof deskripsi !== "string" || !deskripsi.trim()) {
    return "Deskripsi layanan wajib diisi.";
  }

  const numHarga =
    typeof harga === "boolean" || harga === "" || harga === null || harga === undefined
      ? NaN
      : Number(harga);
  if (!Number.isFinite(numHarga) || numHarga <= 0) {
    return "Harga harus berupa angka lebih dari 0.";
  }

  const numDurasi =
    typeof durasi === "boolean" || durasi === "" || durasi === null || durasi === undefined
      ? NaN
      : Number(durasi);
  if (!Number.isFinite(numDurasi) || numDurasi <= 0) {
    return "Durasi harus berupa angka lebih dari 0.";
  }

  if (status !== undefined && status !== "Aktif" && status !== "Nonaktif") {
    return "Status layanan harus 'Aktif' atau 'Nonaktif'.";
  }

  return null;
}

app.get("/", (req, res) => {
  res.json({
    status: "success",
    message: "Backend Beauty Salon aktif (Supabase).",
    timestamp: new Date().toISOString()
  });
});

// GET all (mendukung ?kategori=, ?status=, ?search=)
app.get("/api/layanan", async (req, res, next) => {
  try {
    let query = supabase
      .from("layanan")
      .select("*")
      .order("created_at", { ascending: true });

    const { kategori, status, search } = req.query;

    if (
      typeof kategori === "string" &&
      kategori.trim() &&
      kategori.trim().toLowerCase() !== "semua"
    ) {
      query = query.ilike("kategori", kategori.trim());
    }

    if (
      typeof status === "string" &&
      status.trim() &&
      status.trim().toLowerCase() !== "semua"
    ) {
      query = query.ilike("status", status.trim());
    }

    if (typeof search === "string" && search.trim()) {
      const q = search.trim().replace(/,/g, " ");
      query = query.or(
        `nama_layanan.ilike.%${q}%,kategori.ilike.%${q}%,deskripsi.ilike.%${q}%`
      );
    }

    const { data, error } = await query;
    if (error) throw error;

    res.status(200).json({ status: "success", data: data || [] });
  } catch (err) {
    next(err);
  }
});

// GET by id
app.get("/api/layanan/:id", async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from("layanan")
      .select("*")
      .eq("id", String(req.params.id))
      .maybeSingle();

    if (error) throw error;
    if (!data) {
      return res.status(404).json({ status: "error", message: "Layanan tidak ditemukan." });
    }

    res.status(200).json({ status: "success", data });
  } catch (err) {
    next(err);
  }
});

// POST
app.post("/api/layanan", async (req, res, next) => {
  try {
    const error = validasi(req.body);
    if (error) {
      return res.status(400).json({ status: "error", message: error });
    }

    const now = new Date().toISOString();
    const item = {
      nama_layanan: req.body.nama_layanan.trim(),
      kategori: req.body.kategori.trim(),
      deskripsi: req.body.deskripsi.trim(),
      harga: Number(req.body.harga),
      durasi: Number(req.body.durasi),
      status: req.body.status === "Nonaktif"
