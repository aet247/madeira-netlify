# madeira.services

The local business directory for Madeira Island, Portugal.  
Built with Eleventy + Decap CMS. Hosted on Netlify. Zero database. Zero maintenance.

---

## Deploy in 5 minutes

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial deploy"
git remote add origin https://github.com/YOUR_USERNAME/madeira-services.git
git push -u origin main
```

### 2. Connect to Netlify

1. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project**
2. Connect your GitHub repo
3. Build settings are auto-detected from `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `_site`
4. Click **Deploy site**

### 3. Set your custom domain

In Netlify → **Domain management** → add `madeira.services`  
Update your DNS nameservers to Netlify's as instructed.

### 4. Enable the CMS (one-time setup)

This step lets non-developers add listings via a visual editor at `/admin`.

1. In Netlify → **Identity** → **Enable Identity**
2. In Identity settings → **Registration** → set to **Invite only**
3. In Identity settings → **Services** → **Git Gateway** → **Enable Git Gateway**
4. Go to **Identity** → **Invite users** → invite yourself with your email
5. Check your email, click the invite link, set a password
6. Go to `https://madeira.services/admin` and log in

That's it. The CMS is live.

---

## Adding a listing (non-developer)

1. Go to `https://madeira.services/admin`
2. Log in with your email and password
3. Click **Business Listings** → **New Listing**
4. Fill in the form:
   - **Business Name** — required
   - **Category** — pick from the dropdown
   - **Tagline** — one sentence shown on the card
   - **Description** — full text (supports bold, headings, bullet points)
   - **Contact details** — address, phone, email, website, Instagram
   - **Featured** — toggle on to pin to top of directory
5. Click **Publish** → the site rebuilds automatically (takes ~30 seconds)

The listing is live at `madeira.services/listings/[business-name]/`

---

## Adding a listing (developer)

Create a new markdown file in `src/listings/`:

```bash
touch src/listings/my-business.md
```

```markdown
---
name: "My Business"
tagline: "One sentence about what you do"
category: "Restaurant"
featured: false
regen_fit: "medium"
address: "Rua Example 12, Funchal"
city: "Funchal"
phone: "+351 291 000 000"
email: "hello@mybusiness.com"
website: "https://mybusiness.com"
instagram: "mybusiness"
rating: 4.5
reviews: 120
seo_description: "My Business — category in Funchal, Madeira."
---

Write your full listing description here in Markdown.

## Section heading

Paragraph text, **bold**, *italic*, bullet lists — all supported.
```

Commit and push → Netlify deploys automatically.

---

## Project structure

```
madeira-services/
├── src/
│   ├── index.njk           ← Homepage (hero, grid, submit form)
│   ├── sitemap.njk         ← Auto XML sitemap
│   └── listings/
│       ├── listings.json   ← Sets layout + tag for all listings
│       ├── san-pedro-distribution.md
│       ├── terra-food-concept.md
│       └── eira-do-serrado.md
├── _includes/
│   ├── base.njk            ← Root HTML layout
│   └── listing.njk         ← Individual listing page template
├── _data/
│   └── site.json           ← Global site config
├── admin/
│   ├── index.html          ← Decap CMS entry point
│   └── config.yml          ← CMS schema (fields, categories, etc.)
├── css/
│   └── styles.css          ← All styles (no build step)
├── public/
│   ├── robots.txt          ← Search engine + AI crawler config
│   └── llms.txt            ← LLM-readable directory index
├── .eleventy.js            ← Eleventy config
├── netlify.toml            ← Netlify build + headers config
└── package.json
```

---

## CMS fields reference

Each listing supports these fields in Decap CMS:

| Field | Required | Notes |
|---|---|---|
| Business Name | ✓ | Full trading name |
| Tagline | | One sentence for the card |
| Category | ✓ | Select from list |
| Featured | | Pins to top of directory |
| Regen Fit | | High / Medium / Low alignment badge |
| Description | | Full markdown body |
| Address | | Street address |
| City | | Default: Funchal |
| Phone | | Include +351 country code |
| Email | | |
| Website | | Full https:// URL |
| Instagram | | Handle only, no @ |
| WhatsApp | | Number for wa.me link |
| Rating | | 1–5 decimal |
| Reviews | | Review count |
| SEO Description | | 150 char max for search engines |

---

## Netlify Forms

Listing requests submitted via the homepage form appear in:  
**Netlify dashboard → Forms → listing-request**

Email notifications can be set up in:  
**Forms → Settings → Form notifications**

---

## Updating styles / design

Edit `css/styles.css` directly. All CSS variables are at the top of the file:

```css
:root {
  --green:    #2D4A3E;   /* Primary green */
  --sienna:   #B85C38;   /* Accent / CTA */
  --amber:    #C4993A;   /* Gold / ratings */
  --linen:    #FDFAF4;   /* Background */
}
```

---

## Tech notes

- **No database** — listings are markdown files, versioned in Git
- **No server** — 100% static, served from Netlify's CDN
- **CMS is Git-based** — Decap CMS commits directly to your repo when you save
- **Netlify Identity** is free tier (up to 1,000 active users)
- **Netlify Forms** is free tier (up to 100 submissions/month)
- **Build time** — ~5 seconds for the full site

---

## Roadmap

- [ ] Category pages with dedicated URLs
- [ ] Map view (Leaflet, no API key needed)
- [ ] Multi-language (PT/EN toggle)
- [ ] Image uploads per listing
- [ ] Claimed listing badges

---

## Licence

MIT
