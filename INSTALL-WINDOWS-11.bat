@echo off
chcp 65001 >nul
 title WAR TABLE - Setup
 echo ========================================
 echo          WAR TABLE DESKTOP SETUP
 echo ========================================
 echo.
 where node >nul 2>nul
 if errorlevel 1 (
   echo Node.js belum terpasang.
   echo Buka https://nodejs.org/ lalu instal Node.js versi LTS.
   echo Setelah selesai, tutup dan buka kembali terminal, lalu jalankan file ini lagi.
   pause
   exit /b 1
 )
 echo Memasang komponen Electron. Pastikan internet aktif...
 call npm install
 if errorlevel 1 (
   echo.
   echo Instalasi gagal. Periksa koneksi internet dan coba lagi.
   pause
   exit /b 1
 )
 echo.
 echo Selesai! Jalankan RUN-GAME.bat untuk memainkan game.
 pause
