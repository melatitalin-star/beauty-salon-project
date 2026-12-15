@echo off
cd /d "%~dp0beauty-salon-backend"
if not exist "node_modules" (
  echo Menginstal dependensi backend...
  call npm install
)
echo Menjalankan server Beauty Salon...
npm start
pause