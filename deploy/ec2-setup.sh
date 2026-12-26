#!/usr/bin/env bash
set -euo pipefail

# Ubuntu 22.04 / 24.04 EC2 bootstrap for Sichara (Frontend + Node Backend + Nginx + PM2 + SSL)
APP_DIR="/var/www/sichara"
DOMAIN="sichara.org"

echo "1. Updating system & installing Nginx + Certbot..."
sudo apt-get update -y
sudo apt-get install -y nginx certbot python3-certbot-nginx curl git

echo "2. Installing Node.js 20 LTS & PM2..."
if ! command -v node >/dev/null 2>&1; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
  sudo apt-get install -y nodejs
fi
sudo npm install -g pm2

echo "3. Creating app directory ($APP_DIR)..."
sudo mkdir -p "$APP_DIR"
sudo chown -R "$USER":"$USER" "$APP_DIR"

echo "4. Installing dependencies & building frontend (when code is present in $APP_DIR)..."
if [ -f "$APP_DIR/package.json" ]; then
  cd "$APP_DIR"
  npm ci
  npm run build
  cd "$APP_DIR/backend"
  npm ci --omit=dev
fi

echo "5. Configuring Nginx..."
sudo cp "$APP_DIR/deploy/nginx-sichara.conf" /etc/nginx/sites-available/sichara
sudo ln -sf /etc/nginx/sites-available/sichara /etc/nginx/sites-enabled/sichara
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx

echo "6. Starting Node backend via PM2..."
pm2 start "$APP_DIR/deploy/ecosystem.config.cjs"
pm2 save
pm2 startup systemd -u "$USER" --hp "$HOME" | tail -n 1 | bash || true

echo "------------------------------------------------------------"
echo "Setup complete! Once Route 53 DNS points all 3 domains to this EC2 IP, run:"
echo "  sudo certbot --nginx -d sichara.org -d www.sichara.org -d sichara.net -d www.sichara.net -d sichara.online -d www.sichara.online"
echo "------------------------------------------------------------"
