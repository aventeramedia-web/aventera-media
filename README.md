# Aventera Media

Marketing site for Aventera Media (https://www.aventeramedia.in), built with
Next.js 15 (App Router) and Tailwind CSS.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Editing content

- **Booking link** (`calendly.com/aventeramedia`): `Header.jsx`, `Hero.jsx`, `CTA.jsx`, `Footer.jsx`
- **Email** (`contact@aventeramedia.in`): `Hero.jsx`, `Footer.jsx`
- **Work videos**: the `slots` list in `components/Work.jsx`. Put videos in
  `public/videos` and thumbnails in `public/videos/posters`. Two slots are
  commented out until their files are added. Compress videos first:
  `ffmpeg -i in.mp4 -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart out.mp4`
- **Client logos**: `components/Marquee.jsx` and `public/logos`
- **SEO**: homepage title, description and brand details in `lib/site.js`; service pages set theirs at the top of each `page.js`. Add new pages to `pages` in `lib/site.js` so they reach the sitemap
- **Bing (IndexNow)**: the `.txt` file with a long code name in `public` proves site ownership when new pages are sent to Bing. Keep it
- **Google Search Console**: `public/google40449569b5f8ad16.html` proves site ownership. Keep it
- **Share image / favicon**: `app/opengraph-image.png`, `app/icon.png`

## Structure

- `app/layout.js` — fonts (Nohemi headlines, Outfit subheadlines, Inter Tight backup) and metadata
- `app/page.js` — assembles the home page sections in order
- `app/about`, `app/contact`, `app/careers` — company pages. Open roles live in `lib/careers.js`; give a role an `applyUrl` to switch its Apply button on
- `app/casestudies` — case study grid and one folder per client. A card in the `studies` list without an `href` shows as “Coming soon”; add its page, then its `href` here and in `lib/site.js`
- `content/blog` — blog articles, one file each. See `content/README.md` to add one. Layout in `app/blog`, cover drawings in `components/BlogCover.jsx`
- `app/podcasting/page.js`, `app/launch-videos/page.js` — text for each service page (layout in `components/ServicePage.jsx`)
- `components/` — Header, Hero (with background video), Marquee, Services, CTA, Footer (Work is kept but not shown on the page)
- `tailwind.config.js` — brand colours and font lists
