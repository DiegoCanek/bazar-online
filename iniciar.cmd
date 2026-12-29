@echo off
cd /d "%~dp0"

if not exist node_modules (
  echo Instalando dependencias por primera vez...
  call npm install
)

echo.
echo  Bazar Online
echo  Abre http://localhost:3000 en tu navegador
echo  Para detenerlo: Ctrl + C
echo.

call npm run dev
pause
