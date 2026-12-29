@echo off
cd /d "%~dp0"
echo Ajustando imagenes del home...
node scripts\ajustar-home.mjs
echo.
pause
