@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0"
set "PORT=8765"

rem Check if local server is already listening on PORT
netstat -ano 2>nul | findstr /R /C:"127\.0\.0\.1:%PORT% .*LISTENING" >nul
if %errorlevel%==0 (
  start "" "http://127.0.0.1:%PORT%/"
  exit /b 0
)

rem Detect Python 3 (py -3 / python / python3)
set "PY_CMD="
py -3 -c "import sys; assert sys.version_info[0]>=3" >nul 2>&1 && set "PY_CMD=py -3"
if not defined PY_CMD (
  python -c "import sys; assert sys.version_info[0]>=3" >nul 2>&1 && set "PY_CMD=python"
)
if not defined PY_CMD (
  python3 -c "import sys; assert sys.version_info[0]>=3" >nul 2>&1 && set "PY_CMD=python3"
)

if not defined PY_CMD (
  echo [提示] 未检测到 Python 3，已直接用浏览器打开本地网页（离线可用）。
  echo 如需恢复原有刷题记录，请在页面底部点击「导入恢复进度」并选择 user-data\progress.json。
  start "" "%~dp0index.html"
  ping -n 5 127.0.0.1 >nul
  exit /b 0
)

echo 正在启动本地自动保存复习网站：http://127.0.0.1:%PORT%/
echo 刷题进度将自动保存到 user-data\progress.json（请保持本窗口开启，关闭即停止服务）
echo.
start "" /B cmd /c "ping -n 2 127.0.0.1 >nul & start http://127.0.0.1:%PORT%/"
%PY_CMD% server.py %PORT%
pause
