@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Cai dat may nghe ghi am
echo Cai dat may nghe: can Python 3.12, tai khoang 6 GB, can trong khoang 10 GB trong luc cai.
if not exist .venv\Scripts\python.exe (
  py -3.12 -m venv .venv || python -m venv .venv || goto loi
)
.venv\Scripts\python.exe -m pip install --disable-pip-version-check -r requirements.txt || goto loi
.venv\Scripts\python.exe -X utf8 server.py --setup || goto loi
echo.
echo Da cai xong. Tu gio chi can bam dup mo-ghi-am.bat.
pause
exit /b 0
:loi
echo.
echo Cai dat chua xong. Kiem tra mang va Python 3.12 roi chay lai tep nay.
pause
exit /b 1
