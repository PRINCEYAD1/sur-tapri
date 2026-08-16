# Sur Tapri (सुर टपरी)

A small nostalgia radio: four Bollywood moods, playing inline on the page via
YouTube's official embedded player. Old classics, 90s tapri hits, new
Bollywood, and Bhakti bhajans.

## How playback works

Each mood loads a real, publicly embeddable YouTube "jukebox" video through
the [YouTube IFrame Player API](https://developers.google.com/youtube/iframe_api_reference).
The audio plays right there on the page — no redirect, no downloading, no
hosted MP3s. This is the same mechanism any site uses to embed a YouTube
video; it's licensed playback via YouTube, not a copy of the song.

If you want to swap in your own picks, edit `playlists` in `app.js` — set
`videoId` to any video that allows embedding, and update `tracks` to describe
what's in that mix.

## Files

```
index.html    — markup + meta tags
styles.css    — all styling
app.js        — playlists, player logic, generated backgrounds, clock
```

No build step. No dependencies to install. It's a static site.

## Run it locally

Just open `index.html` in a browser, or serve it so relative paths and
YouTube's embed behave exactly like production:

```bash
npx serve .
# or
python3 -m http.server 8080
```

## Deploy (pick one — all free)

### Option A — Vercel (recommended, fastest)
1. Create a free account at vercel.com and install the CLI: `npm i -g vercel`
2. From inside this folder, run: `vercel`
3. Answer the prompts (link/create a project, keep defaults — it's a static
   site, no framework, no build command needed)
4. You'll get a live `https://your-project.vercel.app` URL immediately.
   Run `vercel --prod` to promote it to your production URL.
5. To use your own domain: Project → Settings → Domains → add it, then
   point your DNS as instructed.

### Option B — Netlify (drag-and-drop, zero CLI)
1. Go to app.netlify.com/drop
2. Drag this whole folder (or a zip of it) onto the page
3. It deploys instantly with a live URL; add a custom domain under
   Site settings → Domain management if you want one

### Option C — GitHub Pages
1. Push this folder to a GitHub repo
2. Repo → Settings → Pages → Source: deploy from branch → `main` / root
3. Your site is live at `https://<username>.github.io/<repo>`

## Making it more reliable

- **Embedding disabled on a video**: if a channel later disables embedding
  on the jukebox you're using, the player will show an error. The page
  already has a "Trouble playing? Open on YouTube ↗" fallback link that
  appears automatically in that case — just make sure to keep it pointed at
  a video you've checked still allows embedding.
- **Ad blockers**: some aggressive ad/privacy blockers block YouTube's iframe
  entirely. There's no clean fix for that beyond the fallback link — it's a
  limitation of embedding any third-party player.
- **Custom domain + HTTPS**: both Vercel and Netlify issue free HTTPS
  certificates automatically once you add a domain — no extra setup.
- **Uptime**: this is a static site (no server, no database), so once
  deployed on Vercel/Netlify it effectively never goes down or sleeps —
  unlike a backend app on a free tier.

## Content note

Song titles listed per mood are informational (what's inside that mix);
actual playback comes from the embedded jukebox video, which may include
additional or slightly different tracks than the list shown. Rights to all
music belong to their respective labels and channels (T-Series, Tips
Official, etc.) — this project only embeds their official, publicly shared
YouTube uploads.
