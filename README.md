# Study abroad consultancy website (static React)

## Run locally
    cd frontend
    npm install
    npm run dev

## Push to GitHub
Create an empty repository (public, for free GitHub Pages), then:

    git init && git add . && git commit -m "First version"
    git branch -M main
    git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
    git push -u origin main

## Deploy on GitHub Pages
Repo Settings > Pages > Source: GitHub Actions. Then Actions tab > Deploy website > Run workflow.

## Custom domain (DNS on Cloudflare)
1. GitHub Settings > Pages > Custom domain: www.yourdomain.com
2. Cloudflare DNS: CNAME www -> YOUR_USER.github.io
3. Bare domain: A records for @ -> 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
4. Keep records "DNS only", then tick Enforce HTTPS once available.
