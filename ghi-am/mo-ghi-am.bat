@echo off
chcp 65001 >nul
cd /d "%~dp0"
title May nghe ghi am - giu cua so nay mo
if not exist .venv\Scripts\python.exe (
  echo Chua cai dat. Hay chay cai-dat.bat truoc.
  pause
  exit /b 1
)
.venv\Scripts\python.exe -X utf8 server.py --open
pause
