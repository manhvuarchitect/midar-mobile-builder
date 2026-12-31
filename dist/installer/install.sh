#!/bin/bash
set -e

echo "=============================================="
echo "    MIDAR MANAGER - OFFLINE INSTALL TOOL     "
echo "=============================================="
echo ""
echo "Dang kiem tra moi truong Docker..."

if ! command -v docker &> /dev/null; then
    echo "[LOI] Khong tim thay Docker tren he thong. Vui long cai dat Docker truoc."
    exit 1
fi

COMPOSE_CMD=""
if docker compose version &> /dev/null; then
    COMPOSE_CMD="docker compose"
elif command -v docker-compose &> /dev/null; then
    COMPOSE_CMD="docker-compose"
else
    echo "[LOI] Khong tim thay docker compose hoac docker-compose. Vui long cai dat Docker Compose."
    exit 1
fi

echo "[1/3] Tao thu muc du lieu..."
mkdir -p ./projects
mkdir -p ./data

if [ ! -f .env ] && [ -f .env.example ]; then
    echo "[+] Khoi tao file .env tu .env.example..."
    cp .env.example .env
fi

echo "[2/3] Dang khoi chay cac container Midar Manager..."
$COMPOSE_CMD up -d

echo ""
echo "[3/3] Cai dat thanh cong!"
echo "=============================================="
echo "He thong Midar Manager da san sang tai:"
echo "-> http://localhost:3000 hoac http://<NAS_IP>:3000"
echo "=============================================="
