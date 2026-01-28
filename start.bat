@echo off
title ZYNKO STORE - Localhost Server
color 0A
echo.
echo ============================================
echo    ZYNKO STORE LOCALHOST SERVER
echo ============================================
echo.
echo Menjalankan server di http://localhost:8080
echo.
echo Tekan Ctrl+C untuk menghentikan server
echo.
echo ============================================
echo.

REM Coba Python 3 dulu
python -m http.server 8080 2>nul
if %errorlevel% equ 0 goto :success

REM Coba Python 2
python -m SimpleHTTPServer 8080 2>nul
if %errorlevel% equ 0 goto :success

REM Coba PHP
php -S localhost:8080 2>nul
if %errorlevel% equ 0 goto :success

echo ERROR: Tidak ada server yang tersedia!
echo.
echo Install salah satu dari berikut:
echo 1. Python: https://www.python.org/
echo 2. PHP: https://www.php.net/
echo.
pause
exit

:success
echo.
echo Server berhenti.
pause