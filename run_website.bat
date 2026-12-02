@echo off
cd /d "%~dp0"
title RAGAV BUILDERS - Local Preview Server

echo Starting RAGAV BUILDERS on http://127.0.0.1:3000 ...

where node >nul 2>nul
if %errorlevel%==0 (
  start "" cmd /c "timeout /t 1 /nobreak >nul & start "" "http://127.0.0.1:3000""
  node "%~dp0server.js"
  goto :end
)

where python >nul 2>nul
if %errorlevel%==0 (
  start "" cmd /c "timeout /t 1 /nobreak >nul & start "" "http://127.0.0.1:3000""
  python -m http.server 3000
  goto :end
)

echo Opening index.html directly in browser...
start "" "%~dp0index.html"

:end
pause
