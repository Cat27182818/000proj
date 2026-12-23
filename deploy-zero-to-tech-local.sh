#!/bin/bash
set -e

server="ubuntu@82.157.65.5"
cd ~/000proj

echo "在本地构建前端"
npm ci
NEXT_PUBLIC_API_BASE_URL='' npm run build

echo "在服务器上更新后端代码和依赖"
ssh "$server" "cd ~/000proj &&
  git pull &&
  backend/.venv/bin/pip install -r backend/requirements.txt"

echo "重启后端"
ssh -t "$server" "sudo /usr/bin/systemctl restart zero-backend"

echo "把页面发布到服务器"
rsync -avz --delete out/ "$server:000proj/out/"
