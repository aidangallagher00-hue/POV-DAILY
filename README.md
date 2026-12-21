# Be a Pro

A static, browser-based sports game with a home screen and two published modes: **Be the QB** and **Step In**. Both have daily challenges and separate leaderboards. The Mike Check is temporarily unpublished; its source is retained for continued development.

## Run locally

Open `index.html` in a browser, or serve this folder over HTTP:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>. The game loads Three.js and fonts from CDNs, so an internet connection is needed.

Settings and streaks are stored in the current browser. Daily scores can be posted to the shared Google Sheets leaderboard when the Apps Script endpoint is configured.

## Step In baseball

Occupied bases show their runners on the infield, and batted balls are followed through flight to a marked landing spot. Baseball and football grandstands use local panoramic textures from `assets/`. Pitch result cards show the ballpark, pitcher, pitch type and speed, location, and count; contact adds modeled exit velocity, launch angle, projected distance, spray angle, and conditions. The optional weather toggle is off by default; wind and rain affect unranked practice, replays, and classic innings. Daily leaderboard play stays weather-neutral.

## The Mike Check (temporarily unpublished)

The Mike Check is a six-snap linebacker series built entirely from original simulated football scenarios. Watch each play from a first-person linebacker view; the run/pass choices appear only after the quarterback’s actions unfold. On a correct read, choose the run gap to fill or the receiver to carry in coverage. Correct reads and assignments stop the play, while wrong choices allow a fixed amount of simulated yardage. Rookie, Pro, and All-Pro settings adjust the action speed and assignment hints. Plays are shuffled for each series, and this mode does not use real-game data, external data services, or the leaderboards.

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

After editing the Apps Script, publish the changes through **Deploy → Manage deployments → Edit → New version → Deploy**. The `/exec` URL stays the same. The `inning` leaderboard mode requires this updated version.

## Free historical scenario data

The baseball catalog includes teams across MLB and is generated from Retrosheet's historical event files. The app also has a six-scenario classic postseason library, including the 1988 World Series, 2001 and 2016 World Series, and 2004 ALCS. Retrosheet provides game situations, batting order, pitcher, counts, runners, outs, scores, and pitch-result sequences. It does **not** provide Statcast pitch type, speed, movement, spin, or plate-location measurements. Those pitch traits are modeled for gameplay and are explicitly labeled as simulated in the app.

The Pages workflow refreshes the daily catalog and the classic library, then deploys the site. Daily scenarios are ordered to rotate batting teams; the daily challenge cycles through distinct catalog entries before repeating and is consistent for everyone on a given date. It is not guaranteed to be a game played that day. Practice uses a deterministic weekly pool of up to seven catalog scenarios. The classic baseball library is available as unranked practice and is regenerated from Retrosheet postseason archives. To generate locally:

```sh
python3 scripts/refresh_free_baseball_scenarios.py
```

Retrosheet allows reuse of its data provided the required credit statement appears prominently; the app footer includes that statement. See the [event-file downloads and notices](https://www.retrosheet.org/game.htm) and [event-file format](https://www.retrosheet.org/eventfile.htm). Baseball Savant and MLB StatsAPI are not used by the automated free-data pipeline.

The classic football library contains five memorable full drives centered on the Helmet Catch, fourth-and-26, the Super Bowl XLIX goal-line interception, New England's Super Bowl LI comeback, and the Minneapolis Miracle. Players start at the historical drive situation and can change the outcome; down, distance, field position, and score respond to their decisions. Each drive marks its famous play and compares the player's result with history. To keep the mode focused on quarterback passing, historical runs and spikes are reimagined as pass decisions, while field goals and post-touchdown conversions are modeled automatically. Historical game situations and results come from nflverse play-by-play; routes and coverage are reconstructed and labeled in the app. Library attempts are unranked. nflverse play-by-play is released under CC-BY-4.0. The daily football drive also uses FTN charting data distributed through nflverse, licensed CC-BY-SA 4.0; follow its share-alike terms for redistributed adaptations.