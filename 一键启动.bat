@echo off
chcp 65001 >nul
title 大学求生舱 · UniSurvival 一键安装与启动

echo ========================================================
echo      大学求生舱 (UniSurvival) 一键安装与启动工具
echo ========================================================
echo.

:: 自动把常见 Node.js 安装路径加入临时 PATH
if exist "C:\Program Files\nodejs\node.exe" (
    set "PATH=C:\Program Files\nodejs;%PATH%"
)

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [提示] 未检测到 Node.js 环境！
    echo 请先前往官网免费下载安装 LTS 版本：https://nodejs.org/
    echo 安装完成后，重新双击本文件即可一键启动。
    echo.
    pause
    exit /b 1
)

echo [1/3] 检测到 Node.js 版本：
node -v
echo.

if not exist "node_modules" (
    echo [2/3] 首次运行，正在自动安装依赖包（大约需要 20~60 秒，请稍候）...
    call npm install
    if %errorlevel% neq 0 (
        echo.
        echo [提示] 官方源较慢或失败，正在自动切换国内淘宝镜像源重试...
        call npm install --registry=https://registry.npmmirror.com
    )
) else (
    echo [2/3] 依赖已安装，跳过安装步骤。
)

echo.
echo [3/3] 正在启动「大学求生舱」并自动打开浏览器...
echo 提示：使用期间请不要关闭此黑色窗口；关闭窗口即停止服务。
echo.
start "" http://localhost:5173
call npm run dev
pause
