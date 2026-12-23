@echo off
chcp 65001 >nul
title 推送 大学求生舱 到 GitHub

echo ========================================================
echo   正在推送到 https://github.com/rtnaxian53-prog/uni-survival
echo ========================================================
echo.
echo [提示] 如果是首次推送，弹出 GitHub 浏览器窗口时点击授权登录即可。
echo.
git push -u origin main
echo.
if %errorlevel% equ 0 (
    echo [成功] 已全部上传到 GitHub！
    start "" https://github.com/rtnaxian53-prog/uni-survival
) else (
    echo [失败] 请确认已在 GitHub 新建名为 uni-survival 的公开空仓库：
    echo        https://github.com/new
)
pause
