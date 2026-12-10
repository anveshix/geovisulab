# GeoVisuLab Production Deployment Guide

This guide covers deploying GeoVisuLab to production across major platforms: **Vercel**, **Docker / Self-Hosted VPS**, **Render**, **Railway**, and **Fly.io**.

---

## 1. Quickest: Deploy to Vercel (Recommended for Next.js)

Since GeoVisuLab is built with Next.js 16 (App Router), Vercel provides zero-configuration deployment with edge caching and automatic scaling:

1. **Push your repository to GitHub** (already configured on `main`).
2. Log into [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your `geovisulab` GitHub repository.
4. **Environment Variables**:
   * `SESSION_SECRET`: Random 32-character string (generate with `openssl rand -base64 32`).
   * `TEACHER_INVITE_CODE`: e.g. `GEOEDU2026`.
   * `DATABASE_URL` (optional): PostgreSQL connection URL (e.g. from Neon, Supabase, or AWS RDS). If omitted, the app runs in demo file mode.
5. Click **Deploy**. Vercel will run `npm ci && npm run build` and launch the app globally.

---

## 2. Docker & Docker Compose (Self-Hosted VPS / AWS EC2 / DigitalOcean)

The repository includes a production multi-stage `Dockerfile` and `docker-compose.yml`.

### Single-Command Deployment with Docker Compose:
```bash
# 1. Clone repository on your server
git clone https://github.com/anveshix/geovisulab.git
cd geovisulab

# 2. Build and run application with PostgreSQL
docker compose up -d --build

# 3. Check container status
docker compose ps

# 4. View logs
docker compose logs -f app
```

The app will be accessible at `http://YOUR_SERVER_IP:3000`.

### Health Check Endpoint:
A live health check is exposed at:
```bash
curl http://localhost:3000/api/health
```
Returns:
```json
{
  "ok": true,
  "service": "geovisulab",
  "storage": "file",
  "databaseConfigured": false,
  "time": "2026-12-10T18:24:27.716Z"
}
```

---

## 3. Deploy to Render

Render is supported via the included `render.yaml` blueprint:

1. Go to [render.com](https://render.com) and connect your GitHub account.
2. Select **Blueprints** -> **New Blueprint Instance**.
3. Select your `geovisulab` repository.
4. Render will read `render.yaml`, set up the build command (`npm ci && npm run build`), and start command (`npm run start`).
5. Set `SESSION_SECRET` and `DATABASE_URL` in the dashboard.

---

## 4. Deploy to Railway

1. Go to [railway.app](https://railway.app) and click **"New Project"** -> **"Deploy from GitHub repo"**.
2. Railway detects the `Dockerfile` or `Procfile` automatically.
3. Add a PostgreSQL plugin if durable database storage is required.
4. Set environment variables (`SESSION_SECRET`, `PORT=3000`).

---

## 5. Deploy to Fly.io

Using the included `fly.toml`:
```bash
# Install flyctl
curl -L https://fly.io/install.sh | sh

# Launch app
fly launch

# Deploy
fly deploy
```

---

## 6. Traditional Ubuntu Linux VPS (Nginx + PM2 + SSL)

If running directly on an Ubuntu 22.04 / 24.04 LTS server:

### Step 1: Install Node.js 22 & PM2
```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs nginx certbot python3-certbot-nginx
sudo npm install -g pm2
```

### Step 2: Build & Start with PM2
```bash
cd /var/www/geovisulab
npm ci
npm run build
pm2 start npm --name "geovisulab" -- start
pm2 save
pm2 startup
```

### Step 3: Nginx Reverse Proxy Configuration (`/etc/nginx/sites-available/geovisulab`)
```nginx
server {
    server_name geovisulab.yourdomain.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/geovisulab /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d geovisulab.yourdomain.com
```

---

## Required Production Environment Variables Reference

| Variable | Description | Default / Example | Required |
|---|---|---|---|
| `NODE_ENV` | Production runtime flag | `production` | Yes |
| `PORT` | Listening port | `3000` | Yes |
| `HOSTNAME` | Bound IP address | `0.0.0.0` | Yes |
| `DATABASE_URL` | PostgreSQL connection string | `postgres://user:pass@host:5432/db` | Optional (falls back to file store) |
| `SESSION_SECRET` | Secret key for auth cookies | 32+ character random string | Yes |
| `TEACHER_INVITE_CODE` | Code required to create teacher classes | `GEOEDU2026` | Yes |
