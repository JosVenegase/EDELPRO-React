@echo off
cd /d "%~dp0"
if not exist "node_modules\vite" (
  echo Instalando dependencias...
  call npm install
  if errorlevel 1 (
    echo ERROR: No se pudieron instalar las dependencias.
    pause
    exit /b 1
  )
)
echo Iniciando EDELPRO React...
call npm run dev -- --open
pause
