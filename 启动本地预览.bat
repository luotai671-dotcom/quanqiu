@echo off
chcp 65001 >nul
cd /d "%~dp0"
if not exist "dist\index.html" call npm run build
if errorlevel 1 (
  echo Build failed.
  pause
  exit /b 1
)
echo Starting Global Airport Institute local preview at http://127.0.0.1:4173 ...
start "" cmd /c "timeout /t 2 >nul & start http://127.0.0.1:4173"
node node_modules\vite\bin\vite.js preview --host 127.0.0.1 --port 4173 --strictPort
if errorlevel 1 (
  echo Preview server exited with an error.
  pause
)
