# studysprinttimer.com

Website of **Study Sprint Timer**, a study timer with an owl for iPhone, iPad and Apple Watch
([App Store](https://apps.apple.com/app/id6788031531)) and for Android phones and tablets
([Google Play](https://play.google.com/store/apps/details?id=com.harundogdu.studysprinttimer)).
The app and the site are in 8 languages: EN, TR, DE, ES, FR, RU, PT-BR, ID.

![Study Sprint Timer](og.jpg)

**Live:** [studysprinttimer.com](https://studysprinttimer.com)

## What's inside

| File | What it is |
| --- | --- |
| `index.html` | Home page. Texts in `assets/home.js`. |
| `support.html` | Questions and answers. Texts in `assets/support.js`. |
| `privacy.html`, `terms.html`, `delete.html` | Legal pages. Texts in `legal.js`. |
| `get.html` | Sends the visitor to the right store. `?s=sinav`, `plan`, `ses`, `kitap` or `baykus` opens the matching App Store page on iPhone. `?k=instagram`, `tiktok`, `youtube`, `facebook` or `hikaye` tags where the visitor came from; it can be combined with `s` (`?s=sinav&k=instagram`). |
| `404.html` | Opens for any unknown address, however deep, so its paths start with `/`. |
| `assets/site.css`, `assets/site.js` | Shared by every page: colors, devices, stickers, top bar, footer, language and theme. |
| `assets/boot.js` | Runs in the head before anything is drawn: theme, language, loading screen. `data-hero` on its tag lists the first screens to download. |
| `assets/screens/<lang>/` | App screens in that language, from 1.6.9. `android-*` and `tablet-*` are drawn from the Android app's own code, the rest are captures. |
| `assets/stickers/`, `assets/icons.svg`, `assets/fonts/` | Owls and objects from the app, icons, and Nunito + Inter (OFL). |
| `reviews.json` | Rating and review cards. Refreshed every Monday by `.github/workflows/reviews.yml` with `scripts/fetch_reviews.py`. Last names are cut to an initial. |
| `play_reviews.json` | Google Play reviews, written by `scripts/site_play_yorumlari.py` in the app repo. |
| `announcements.json` | Read by the app, not by the site. |
| `og.jpg` | Image shown when a link is shared. `python3 scripts/gen_og.py` makes it from `scripts/og_template.html`. |
| `app-ads.txt`, `.well-known/security.txt` | AdMob sellers and the address for security reports. `.nojekyll` keeps GitHub Pages from dropping the dot folder. |

`shots/`, `clips/`, `media/`, `og.png` and the scripts `capture_shots.sh`, `process_shots.sh` and
`widget_kare.sh` belong to the previous design. No page loads them any more.

## How it works

- **No build step.** Plain HTML, CSS and JavaScript.
- **Languages.** The HTML is in English. The other seven languages live in the dictionaries under the
  same `data-i18n` keys; a missing key falls back to English. The page follows the browser's language,
  a choice in the menu is remembered, and `?lang=tr` opens a page in a given language.
- **Same layout on every screen.** Devices and stickers are placed in design units (`--u`) that scale
  with the panel, and two-line headings are sized to their longest line. Under 700 px the columns stack.
- **Light and dark.** Follows the system until the visitor picks one.

## When a new app version ships

1. `news_*` in `index.html` and `assets/home.js`.
2. `ft_version` in `assets/site.js` and in the footer of the five pages, `softwareVersion` in `index.html`.
3. Any screen that changed, in `assets/screens/`, then `python3 scripts/gen_og.py`.
4. Counts such as themes, timers and sounds (`c_look_*`, `c_sound_*`), and the answers in `support.html`.

5. `python3 scripts/stamp_assets.py`, see below.

If the app icon changes: `icon.png`, `favicon.png` and `assets/icon.webp` (132 px).
If the TikTok name changes, search the repo for `study.sprint.time`.

## Development

```bash
python3 -m http.server 8000
```

After any change to a `.css` or `.js` file, run `python3 scripts/stamp_assets.py` before you commit.
It writes a short hash into the links (`site.css?v=1a2b3c4d`). Cloudflare tells browsers to keep
these files for 4 hours, so without a new address a returning visitor gets the new page with the
old styles and texts.

## Deployment

Hosted on **GitHub Pages** (branch `main`, root) behind **Cloudflare** (DNS + HTTPS).
Every push to `main` deploys automatically.

---

© 2026 Study Sprint Timer · Harun Doğdu
