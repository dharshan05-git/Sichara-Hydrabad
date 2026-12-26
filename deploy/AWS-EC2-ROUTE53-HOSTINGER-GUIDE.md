# Deploying Sichara on 3 Domains (`sichara.org`, `sichara.net`, `sichara.online`) via AWS EC2 + Route 53 (Hostinger)

You only need **one AWS EC2 instance**, **one Nginx server**, and **one Node.js backend**. All 3 domains point to the same EC2 Elastic IP, and Nginx + Express serve them together seamlessly.

---

## Step 1: Launch AWS EC2 & Allocate an Elastic IP
1. In **AWS EC2**, launch an **Ubuntu 24.04 LTS** instance (`t3.micro` or `t3.small`).
2. In the **Security Group**, allow inbound:
   - **SSH (`22`)** from **My IP** only
   - **HTTP (`80`)** from `0.0.0.0/0`
   - **HTTPS (`443`)** from `0.0.0.0/0`
   *(Do **not** open port `5000` publicly — Nginx proxies `/api` internally.)*
3. Under **Network & Security → Elastic IPs**, allocate an Elastic IP and **Associate** it with your EC2 instance so the IP never changes.

---

## Step 2: Create 3 Hosted Zones in AWS Route 53 & Connect Hostinger
> **Important:** Each Route 53 Hosted Zone gets its **own** 4 AWS nameservers (`NS` records). Do not reuse one domain's `NS` servers for the other two!

Repeat these steps for each domain (**`sichara.org`**, **`sichara.net`**, and **`sichara.online`**):

1. Open **AWS Route 53 → Hosted zones → Create hosted zone**:
   - Enter the domain name (`sichara.org`, then repeat for `sichara.net` and `sichara.online`).
   - Type: **Public hosted zone**.
2. Inside that hosted zone, create two **A records** pointing to the **same EC2 Elastic IP**:
   - Record 1: Name = *(leave blank)*, Type = `A`, Value = `<Your EC2 Elastic IP>`
   - Record 2: Name = `www`, Type = `A`, Value = `<Your EC2 Elastic IP>`
3. Copy the **4 `NS` (Name Server) values** shown in **that** hosted zone.
4. Log in to **Hostinger → Domains → select the matching domain → DNS / Nameservers → Change nameservers** and paste those 4 AWS `NS` values *(remove trailing dots if Hostinger rejects them)*.

Wait 10–30 minutes for DNS propagation across all 3 domains.

---

## Step 3: Upload Code & Configure EC2
1. SSH into your EC2 instance and place the project in `/var/www/sichara`.
2. Create `/var/www/sichara/backend/.env` (matching `backend/.env.example`) with **all 6 origins** in `ALLOWED_ORIGINS`:
   ```env
   NODE_ENV=production
   PORT=5000
   RESEND_API_KEY=re_your_live_key
   OWNER_EMAIL=ninesitedevelopers@gmail.com
   RESEND_FROM=Sichara <info@sichara.org>
   ALLOWED_ORIGINS=https://sichara.org,https://www.sichara.org,https://sichara.net,https://www.sichara.net,https://sichara.online,https://www.sichara.online
   JOBS_PROVIDER=google-sheets
   JOBS_CACHE_TTL_MS=10000
   GOOGLE_SHEETS_CSV_URL=your_published_csv_url
   ```
   *(Verify at least `sichara.org` in Resend so `info@sichara.org` can send confirmations regardless of which of the 3 domains the visitor submits a form from.)*
3. Run the setup script:
   ```bash
   chmod +x /var/www/sichara/deploy/ec2-setup.sh
   /var/www/sichara/deploy/ec2-setup.sh
   ```

---

## Step 4: Enable Free HTTPS (SSL) for All 3 Domains
Once `sichara.org`, `sichara.net`, and `sichara.online` all resolve to your EC2 Elastic IP, issue **one multi-domain SSL certificate**:
```bash
sudo certbot --nginx \
  -d sichara.org -d www.sichara.org \
  -d sichara.net -d www.sichara.net \
  -d sichara.online -d www.sichara.online
```
Certbot configures HTTPS on port `443`, HTTP → HTTPS redirects, and automatic renewal for all 6 hostnames.

---

## SEO Note (Optional: Primary vs. Redirect)
Currently, `deploy/nginx-sichara.conf` serves the full site directly on all 3 domains (`sichara.org`, `sichara.net`, `sichara.online`).
- If you want Google Search to treat one domain (e.g. `sichara.org`) as primary and avoid duplicate-content penalties while keeping `.net` and `.online` working for visitors, you can add a simple `301` redirect server block in Nginx later so `sichara.net` and `sichara.online` automatically forward visitors to `https://sichara.org`.

---

## Updating the Website Later
```bash
cd /var/www/sichara
git pull
npm ci && npm run build
cd backend && npm ci --omit=dev
pm2 restart sichara-backend
```
