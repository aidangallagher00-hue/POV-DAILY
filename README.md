# POV Daily

A static, browser-based prototype of a daily first-person sports game. It has two modes: **Be the QB** and **Step In**.

## Run locally

Open `index.html` in a browser, or serve this folder over HTTP:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>. The game loads Three.js and fonts from CDNs, so an internet connection is needed.

Scores, settings, and streaks are stored in the current browser only. There is no shared leaderboard or server-side score storage yet.

## Publish with GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` deploys the site when changes are pushed to `main`. In the repository settings, open **Pages** and set the build and deployment source to **GitHub Actions**. The first deployment will then publish the site; its URL appears in the workflow run.

## Shared work leaderboard

The page can use a Google Sheets-backed leaderboard. The Apps Script source is in `leaderboard-apps-script.gs`.

1. Create a Google Sheet.
2. Open **Extensions → Apps Script**.
3. Replace the script with the contents of `leaderboard-apps-script.gs`.
4. Use **Deploy → New deployment → Web app**.
5. Set **Execute as** to **Me** and **Who has access** to **Anyone**.
6. Deploy, authorize the app, and copy the `/exec` URL.
7. Set `const SCORE_URL='PASTE_THE_EXEC_URL_HERE';` in `index.html`.
8. Commit and push `index.html`.

The sheet is created automatically with a `Scores` tab when the first score is submitted. Scores include the date, mode, name, score, result line, difficulty, emoji card, and submission time. The leaderboard is publicly readable and writable to anyone who has the web app URL.

After editing the Apps Script, publish the changes through **Deploy → Manage deployments → Edit → New version → Deploy**. The `/exec` URL stays the same.