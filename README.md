# NEON DRIVE FM website

A static GitHub Pages website for the NEON DRIVE FM AzuraCast station.

## Files
- `index.html` — page content
- `styles.css` — neon synthwave styling
- `config.js` — your AzuraCast stream/API settings
- `app.js` — player and now-playing updates

## Configure AzuraCast
1. Open your station's public page in AzuraCast.
2. Copy the public listen/stream URL for the MP3 mount.
3. Find the station's shortcode (often `neon_drive_fm`) and your AzuraCast server hostname.
4. Edit `config.js` and replace `YOUR-AZURACAST-HOST` with the real hostname.
5. Set `streamUrl` to the exact public stream URL copied from AzuraCast.
6. Set `nowPlayingUrl` to `https://YOUR-HOST/api/nowplaying/YOUR_STATION_SHORTCODE`.
7. Optionally add the station contact email.

Do not publish an API key in `config.js`. The public now-playing endpoint is intended for public station information.

## Publish with GitHub Pages
1. Create a public repository named `neon-drive-fm`.
2. Upload all five files to the repository's top level (not inside another folder).
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/(root)`, then click **Save**.
6. Wait for the deployment to finish. Your site will be at:
   `https://YOUR-GITHUB-USERNAME.github.io/neon-drive-fm/`

GitHub Pages serves a static site. AzuraCast continues to provide the live radio stream and now-playing data.
