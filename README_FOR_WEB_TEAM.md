# Marvelous Designer 2026.2 Pioneer Resource Hub

Static website handoff. No build step, CMS, embed provider, or runtime dependency is required by the hub. It has not been published.

## Deploy

1. Publish `index.html`, `styles.css`, `app.js`, and the full `assets/`, `manuals/`, and `media/` directories together. Keep their paths relative to `index.html`. This README is for the handoff, not part of the site.
2. Use the agreed 2026.2 URL; do not overwrite the 2026.1 site unless that has been agreed separately. The English page is the default. Direct locale links use `?lang=zh-CN` (Simplified Chinese), `?lang=ja` (Japanese), or `?lang=ko` (Korean).
3. Keep the resource hub unlisted, with no site navigation or sitemap entry. The page contains a `noindex, nofollow, noarchive` meta tag. Where possible, apply `X-Robots-Tag: noindex, nofollow, noarchive` to the complete hub path, including direct manual and media URLs. This is a link-only setup, not an authentication gate.
4. Serve the videos as `video/mp4` with byte-range support (`206 Partial Content`) for smooth playback and seeking. The four web encodes are H.264 with AAC audio, at up to 1080p, with fast start. They are served from the same site; no YouTube or other third-party player is needed.

## Post-deploy QA

- Open the default page and all three locale links on desktop and mobile. Test the Chinese link and playback over a mainland China connection in the WeChat browser.
- Try all six manual links on each locale. In Simplified Chinese, Japanese, and Korean, check that the localized manual is listed first and that the English link is available both on the feature card and within the translation. Check all four demos and both feedback templates.
- The page intentionally does not include a build download link or a Discord invite. Each participant receives a personal download link through the Pioneer team. English, Japanese, and Korean link to the three private Discord channels and explain their purposes. Those links require existing Discord access; they do not grant access. Simplified Chinese only shows one-to-one WeChat instructions.

`manuals/` contains six English manuals and 18 localized manuals (Simplified Chinese, Japanese, and Korean). Internal review banners are omitted. Localized manuals include an English source link and a translation notice. Knot Tying uses the approved English and Korean source; the Chinese and Japanese references are based on the same approved version.

The 2026.2 key visual uses the supplied desktop and mobile crops. `media/` contains the web encodes, their preview images, and two screenshots extracted from the manuals. The original demo MP4s are not included.
