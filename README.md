# EuPC Annual Conference 2027 — website

Website for the annual conference of European Plastics Converters (EuPC), published with GitHub Pages.

Live site: https://khatunazabakhidze.github.io/EuPC-Events/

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
- Editing on GitHub: open the file, click the pencil icon, edit, then **Commit changes**. The site updates automatically within a minute or two (progress is shown under the **Actions** tab).

> This repository is public: everything committed here, including earlier versions, can be seen by anyone. Only add information that is ready to be published.

## Publishing (one-time setup)

1. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
2. Every change saved to `main` is then published by [`.github/workflows/pages.yml`](.github/workflows/pages.yml).
3. Optional custom domain (e.g. `conference.eupc.org`): enter it under **Settings → Pages → Custom domain** and add the DNS record GitHub shows.

## Previewing locally (optional)

Open `public/index.html` through any local web server, for example from the `public` folder:

```
npx serve
```

## Structure

```
.github/workflows/pages.yml   publishes the site
public/
  index.html                  page layout
  content.js                  ← ALL conference content
  app.js                      builds the page from content.js
  styles.css                  EuPC blue & yellow design
  assets/                     logo, hero picture, speaker photos, sponsor logos
```

© European Plastics Converters (EuPC). All rights reserved. The EuPC name and logo may not be reused without permission.
