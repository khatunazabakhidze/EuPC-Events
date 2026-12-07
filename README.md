# EuPC Annual Conference 2027 — website

Website for the annual conference of European Plastics Converters (EuPC), hosted on [Railway](https://railway.com).

## Updating the content

**All text, links and images are in one file: [`public/content.js`](public/content.js).** You don't need to touch any other file.

| What | Where in `content.js` |
|---|---|
| Theme, dates, city, venue | top of the file (`theme`, `dateLabel`, `startDate`, `city`, `venueName`) |
| Main page picture | `heroImage` — upload a photo to `public/assets/` (e.g. `hero.jpg`, ~1920×1080) and set `heroImage: "assets/hero.jpg"` |
| **Registration link** | `registration.url` — paste the link; every "Register" button on the site then points to it. While empty, the site shows "Registration opens soon". |
| Fees | `registration.fees` |
| Speakers | `speakers.list` — add photos to `public/assets/speakers/` (square images) |
| Agenda | `agenda.days` — each day has a list of sessions (`type: "break"` or `"social"` changes the style) |
| Sponsorship | `sponsorship.packages`, `sponsorship.brochureUrl` (PDF link), `sponsorship.sponsors` (confirmed sponsor logos) |
| Venue & hotels | `venue` |
| FAQ | `faq.list` |

- To **hide a whole section** (and its menu link), set `enabled: false` on it.
- Lines marked `TODO` are placeholders to replace before going live.
- Editing on GitHub: open the file, click the pencil icon, edit, then **Commit changes**. Railway redeploys automatically within a minute or two.

## Deploying on Railway

1. In Railway: **New Project → Deploy from GitHub repo →** select `EuPC-Events`.
2. Railway detects Node.js and runs `npm start` (`node server.js`). No environment variables are needed.
3. In the service's **Settings → Networking**, click **Generate Domain** (or add a custom domain such as `conference.eupc.org`).

Health check: `/health`.

## Running locally (optional)

Requires Node.js 18+:

```
npm start
```

Then open http://localhost:3000.

## Structure

```
server.js          tiny static web server (no dependencies)
railway.json       Railway deploy settings
public/
  index.html       page layout
  content.js       ← ALL conference content
  app.js           builds the page from content.js
  styles.css       EuPC blue & yellow design
  assets/          logo, hero picture, speaker photos, sponsor logos
```
