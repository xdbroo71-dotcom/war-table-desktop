@echo off
chcp 65001 >nul
cd /d "%~dp0"
call npm run build
if errorlevel 1 (
  echo Build gagal. Pastikan INSTALL-WINDOWS-11.bat sudah dijalankan.
  pause
  exit /b 1
)
echo.
echo Hasil installer dan portable ada di folder dist.
pause
