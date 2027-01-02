@echo off
title MIDAR MANAGER - CAI DAT DOCKER OFFLINE
color 0b
echo ==============================================
echo     MIDAR MANAGER - OFFLINE INSTALL TOOL
echo ==============================================
echo.

where docker >nul 2>nul
if %errorlevel% neq 0 (
    echo [LOI] Khong tim thay Docker tren he thong!
    echo Vui long cai dat Docker Desktop cho Windows truoc khi tiep tuc.
    pause
    exit /b 1
)

echo [1/3] Tao thu muc luu tru du lieu...
if not exist projects mkdir projects
if not exist data mkdir data

if not exist .env (
    if exist .env.example copy .env.example .env >nul
)

echo [2/3] Dang khoi dong cac container Midar Manager...
docker compose up -d 2>nul
if %errorlevel% neq 0 (
    docker-compose up -d
)

echo.
echo ==============================================
echo   [THANH CONG] MIDAR MANAGER DA SAN SANG!
echo   Truy cap he thong tai: http://localhost:3000
echo ==============================================
echo.
pause
