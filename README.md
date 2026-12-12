# Reading the Ravens

[Read the guide](https://pprvrt.github.io/reading-the-ravens/) · [Start with the opening snap](https://pprvrt.github.io/reading-the-ravens/#f-boot) · [Film notes](docs/film-notes.md)

**What to watch besides the ball.** Learn to read an NFL play with the 2026 Baltimore Ravens. Make a prediction while the action is paused, then follow the players through the finish. The October 30 edition covers statistics through Week 7.

The build embeds the article, illustrations, film stills, roster portraits, CSS and JavaScript in one HTML file. It runs offline with system fonts. The only network requests on page load are for Google Fonts.

*Independent of the Baltimore Ravens and the NFL. The film studies use estimated positions. The guide identifies illustrative plays and simulations separately.*

## Contents

- **Part I · The language of the game.** Chapters 1–10: field, personnel, formations (with tempo and cadence), gaps and the box, defensive fronts (with box and spill), coverage (with Tampa 2, Cover 2 man, and the sky, buzz and cloud rotations), pressure and protection, routes and concepts (with the quick game and play-action), quarterback reads and timing, and the matchup lab.
- **Part II · Ravens offense.** Chapter 11, Doyle's system: perimeter blocking, the zone and gap run game, duo, trap and toss, the read option, RPOs, designed quarterback runs, play-action, the choice route and screens.
- **Part III · Ravens defense.** Chapter 12, Minter's defense (disguise, simulated pressure, the run-defense trade), and Chapter 13, how offenses attack it.
- **Part IV · Reading the game.** Chapters 14–17: before the snap, at the snap, situations (including the red zone and the two-minute drill) and special teams.
- **Glossary and sources.** The glossary lists 116 terms. Hover, focus or tap a marked term for its definition, or a player’s name for a roster card.

The guide spans 17 chapters and includes [thirteen film studies](#plays-traced-from-film), 38 playbook plates, a matchup lab with six coverages and five concepts, blind quarterback practice and seven scored reads with five alternate looks.

## Layout

```
src/
  head.html        <title>, meta, fonts, base CSS (theme tokens on :root, dark mode)
  share.html       social card layout using the cover portrait and brush edges
  editorial.css    cover, chapter spreads, responsive typography and field palettes
  art/             illustrations, vector masthead and local roster headshots
    film/          eleven cropped WebP frames for six photo features
    teams/         opponent SVGs for the film matchup labels
  roster.json      official roster snapshot and source image URLs
  statistics.json  historical chart values, comparison groups and sources
  body.html        the article: chapters, figure mount points, glossary/sources sections
  js/
    engine.js      field geometry, path timing, after-path simulation, spacing, Board and Figure UI
    scenes.js      animated plays (film reconstructions and generic illustrations), lab data, fronts, personnel
    plates.js      static playbook plates (PLATES), quarterback progression scene, glossary additions
    film.js        playback controls, film questions, scored reads, concept sketches and quarterback practice
    studies.js     paired reads, alignment, coverage, pressure, broadcast framing and raised turf
    players.js     roster name matching, number pills and player cards
    init.js        glossary, quizzes, lab mounting, boot(): mounts every figure, numbers chapters, builds the TOC
scripts/
  charts.mjs       renders the three historical charts
  roster.mjs       refreshes the roster and converts headshots to WebP
  build.mjs        concatenates src/ into docs/index.html
tests/
  content.cjs      alignment, pressure count, guard timing, possession, sources, links and lab targets
  validate.cjs     motion: speeds above human limits, players who stop before the end of a play
  occlusion.cjs    legibility: player counts, overlapping markers, out-of-view players, labels hiding players
  teams.cjs        colours: offense and defense never share a team colour within a scene
  browser.py       Playwright: interaction run, element screenshots, animation contact sheets
docs/
  index.html       generated page served by GitHub Pages
  share.png        public 1200 × 630 image for X and Open Graph previews
  film-notes.md    film timing, field landmarks, evidence and estimates
```

## Build and check

Use Node.js 18 or newer. The build and validators need no package install. Open [docs/index.html](docs/index.html) locally after building.

```sh
npm run build          # writes docs/index.html
npm run check          # Node validators (no install needed)

# Optional browser checks in a Python environment
python3 -m pip install playwright pillow
python3 -m playwright install chromium
npm run test:browser
```

The browser utilities write screenshots and frame sheets to the ignored `tests/shots/` directory.

```sh
python3 tests/browser.py shots 390 dark "#f-prog@3.6,[data-plates=quick]"
python3 tests/browser.py frames "#f-prog" 0.5,1.4,2.7,3.6 prog.png "Scramble drill"
```

The validators exit with a failure if the publication is stale, a content check fails, a marker moves too fast, a player stops unexpectedly, labels obscure players, markers overlap for too long or team colors conflict. For a local Chromium installation, set `CHROMIUM_PATH` to the executable before running the browser tests.

## Sharing the guide

The [share card](docs/share.png) is a separate file so social crawlers can fetch it directly. After changing [its layout](src/share.html) or the cover artwork, run `npm run card` with the Playwright environment active and Google Fonts reachable. Commit the updated PNG. The regular build needs no browser. The preview text and absolute URLs live in [src/head.html](src/head.html).

## Field studies

Chapter 1 projects the same eleven offensive players onto raised turf and an optional overhead diagram. In Chapter 4 the tackle faces the right guard across the line. Compare their helmet positions at 2i, 2 and 3.

Chapter 6’s [Two safeties. Three endings.](https://pprvrt.github.io/reading-the-ravens/#shell-study) starts all three calls from the same two-high look for comparison. The four defenders move toward the coverage gallery’s landmarks for Cover 2, Cover 4 and Cover 3 buzz. The ovals show deep responsibilities. The full gallery varies the starting alignments and models how defenders react to four vertical routes.

[Watch his feet](https://pprvrt.github.io/reading-the-ravens/#ch-routes) opens Chapter 8 with a receiver planting his foot. The [route tree](https://pprvrt.github.io/reading-the-ravens/#f-tree) compares the slant and dig. Select any of the nine route names to trace its path from Z and see the example break depth. Select the same name again to restore the comparison.

The comparison in Chapter 3 pairs two illustrated endings on one clock. Read 3’s alternate look changes the receiver to a back splitting out. In Chapter 15, compare Gap (pull) and Fake pull at 0.5 seconds, then advance past the exchange. In [The turn](https://pprvrt.github.io/reading-the-ravens/#wiggins-turn), follow Nate Wiggins’s hips across three poses.

The raised [sideline view](https://pprvrt.github.io/reading-the-ravens/#sideline) sits directly below the Chapter 11 touchdown replay. It identifies the blocker once the reader answers the question above or plays or scrubs the close-up. It projects three tracks from the same reconstruction and opens at 5.1 seconds. Play runs the whole excerpt at half speed. The alignment, coverage, pressure, route and broadcast drawings are teaching examples.

## Film room

### Plays traced from film

Each link opens the interactive replay in the published guide. The [film notes](docs/film-notes.md) document the reference frames, timing and uncertainties. The build includes the estimated tracks and eleven cropped frames from seven plays. The video recordings stay outside the project.

The matchup labels reuse the masthead raven and the NFL club marks from the [Ravens schedule](https://www.baltimoreravens.com/schedule/) for [Indianapolis](https://static.www.nfl.com/league/api/clubs/logos/IND.svg), [Dallas](https://static.www.nfl.com/league/api/clubs/logos/DAL.svg), [Tennessee](https://static.www.nfl.com/league/api/clubs/logos/TEN.svg), [Atlanta](https://static.www.nfl.com/league/api/clubs/logos/ATL.svg) and [Cincinnati](https://static.www.nfl.com/league/api/clubs/logos/CIN.svg). All six marks are embedded in the page.

| Where | Game | Clock | What to watch |
| --- | --- | --- | --- |
| Opening | Week 1 · at Indianapolis | Q1 10:27 | [Jackson and Henry sell the handoff](https://pprvrt.github.io/reading-the-ravens/#f-boot) |
| Chapter 11 | Week 1 · at Indianapolis | Q2 5:12 | [Moore’s block ahead of Henry](https://pprvrt.github.io/reading-the-ravens/#f-oz) |
| Chapter 11 | Week 1 · at Indianapolis | Q1 8:25 | [Jackson reads the edge](https://pprvrt.github.io/reading-the-ravens/#f-arc) |
| Chapter 11 | Week 1 · at Indianapolis | Q2 7:04 | [Flowers releases from the backfield](https://pprvrt.github.io/reading-the-ravens/#f-choice) |
| Chapter 11 | Week 7 · vs. Cincinnati | Q1 13:45 | [Flowers cuts inside on the screen](https://pprvrt.github.io/reading-the-ravens/#f-screen) |
| Chapter 12 | Week 1 · at Indianapolis | Q1 12:40 | [Hamilton draws the tackle inside](https://pprvrt.github.io/reading-the-ravens/#f-pressure) |
| Chapter 12 | Week 4 · vs. Tennessee | Q1 14:18 | [Simpson intercepts a deflection](https://pprvrt.github.io/reading-the-ravens/#f-pick) |
| Chapter 13 | Week 5 · at Atlanta | Q2 6:30 | [Penix leads London past the underneath coverage](https://pprvrt.github.io/reading-the-ravens/#f-rush3) |
| Chapter 13 | Week 7 · vs. Cincinnati | Q4 12:52 | [Burrow escapes and Higgins doubles back](https://pprvrt.github.io/reading-the-ravens/#f-higgins) |
| Chapter 13 | Week 4 · vs. Tennessee | Q2 0:46 | [Hamilton forces a fumble](https://pprvrt.github.io/reading-the-ravens/#f-strip) |
| Chapter 16 | Week 3 · Dallas in Rio | Q4 0:23 | [Wiggins contests the fade](https://pprvrt.github.io/reading-the-ravens/#f-fade) |
| Chapter 16 | Week 3 · Dallas in Rio | Q4 0:14 | [Pickens turns toward the front pylon](https://pprvrt.github.io/reading-the-ravens/#f-out) |
| Chapter 16 | Week 3 · Dallas in Rio | Q4 0:07 | [Jackson finds Flowers with one timeout left](https://pprvrt.github.io/reading-the-ravens/#f-drive) |

### Stills in the article

The [opening fake](https://pprvrt.github.io/reading-the-ravens/#film-fake) in Chapter 3 and [pressure close-up](https://pprvrt.github.io/reading-the-ravens/#film-edge) in Chapter 7 connect the diagrams to the players’ body positions. Chapter 11 follows [Flowers’s cut](https://pprvrt.github.io/reading-the-ravens/#film-cut) through three frames. Chapter 16 pairs [the two throws to Pickens](https://pprvrt.github.io/reading-the-ravens/#film-pylons). The screen starts with the catch. The Dallas comparison starts just before Pickens breaks on third down. Answering the preceding question or scrolling past it reveals the finish in place.

Chapter 13 compares [London and Higgins at the catch](https://pprvrt.github.io/reading-the-ravens/#film-crossers) and shows [Simpson’s dive](https://pprvrt.github.io/reading-the-ravens/#film-dive) from the end zone. The film shows two missed tackles against Cincinnati. Baltimore’s exact coverage assignments remain uncertain.

Keep the intrinsic image dimensions in `src/body.html` in sync with each WebP. The gold circles use percentage coordinates within each crop. Adjust `--x`, `--y` and `--size` on the corresponding frame if the crop changes.

### Playback and practice

Use the layer menu to isolate routes, coverage or protection. The TV crop is an illustrative view centered on the line. Switching calls in the coverage and line galleries preserves the current time. Expand opens a zoomable dialog. Escape returns to the article.

In each study, “Play the snap” and the controls below the field operate the same timeline. At the pause, the choices take the button’s place. Answering holds the frame. “Continue the play” unlocks the full timeline, coaching layers and the play-by-play with sources. Each set of choices glows briefly when it comes into view, unless the reader prefers reduced motion.

The film studies and quizzes restrict the timeline and hide coaching overlays until the prediction. The quiz score records first attempts for this page visit. The browser stores only the most recent chapter ID for the resume link.

The lab uses authored coaching verdicts and release times. In blind practice the defense is randomized. The spacing readout samples a no-throw replay every tenth of a second from 0.5 through 3.2 seconds. It measures centers of drawn markers, including spacing adjustments. Three yards is a teaching threshold. The selected pass animates to its target without predicting a completion.

## Publishing

[GitHub Pages](https://pprvrt.github.io/reading-the-ravens/) serves `docs/` from `main`. Edit the sources, run `npm run build` and `npm run check`, then commit the source changes and the generated `docs/index.html` together. Pushing to `main` publishes that build.

## Editing guide

### Text

Edit `src/body.html`. Chapter numbers are assigned at load time in document order, so a chapter can be added or moved without renumbering; the number in each `<span class="chapnum"><b>N</b>` is a placeholder. Refer to other chapters by link (`<a href="#ch-qb">…</a>`), not by number.

Glossary terms: wrap a word in `<span class="g" data-g="key">word</span>` and define `key` in `GLOSS` (`src/js/init.js`) or `GLOSS_ADD` (`src/js/plates.js`) as `['Title', 'Definition']`. The glossary section is generated from these.

### Roster and statistics

Run `npm run roster` with `cwebp` installed to refresh the [official Ravens roster](https://www.baltimoreravens.com/team/players-roster/) and local portraits. Review roster changes, short names in `src/js/players.js` and the retrieval date in `src/body.html` before rebuilding. The regular build reads the saved snapshot and photos offline.

Edit chart rows and source URLs in `src/statistics.json`. The October edition preserved rates but lacked retrieval dates and most raw counts. Leave unavailable fields unknown. For a new snapshot record the retrieval date, sample, numerators and denominators where available, and update the surrounding prose and edition date. Run the build before checking the generated page.

### Animated scenes (`src/js/scenes.js`, `src/js/plates.js`)

Coordinates are in yards: `x` from 0 to 53.33 across the field from the left sideline (`MID` = 26.67, `T(dx)` = `MID + dx`), `y` relative to the line of scrimmage (positive = downfield). Helpers: `pB`/`pBD` (Ravens offense/defense), `pO`/`pOD` (opponent), `OL5`, `OLX`.

A scene object:

| Field | Meaning |
|---|---|
| `title`, `src`, `tag`, `recon` | headings, source line, label, provenance note under the board |
| `los`, `first` | yard line of scrimmage and line to gain (drawing only) |
| `view {y0,y1}`, `mobileView` | visible area; optional crop on phones |
| `t [t0,t1]`, `rest`, `end` | timeline, start frame, whistle |
| `gun` | shotgun snap (ball reaches the QB at 0.32 s) |
| `players` | `{id, lab, team 'B'/'O', side 'off'/'def', x, y, m, kind, v, d, pre, on, chase, after:'stay', name}` |
| `ball` | `{t, hold:id}` sets possession. A pass `{t, pass:id, at}` reaches the receiver at `at`. Add `miss:[x,y]` to end the flight without a catch or `tip:{id,t}` for a deflection. For a fumble, use `{t, from:id, loose:id, at, hold:''}` and set possession on recovery. |
| `moments` | `[time,label]` entries. The first entry sets the prediction pause for a film study. |
| `beats` | `[time, html]` captions synced to the timeline |
| `rings`, `labels`, `zones` | highlights `[t0,t1,id]`, callouts `{t0,t1,x,y,text,anchor}`, coverage zones |
| `generic` | concept illustration: replaces player initials with role letters, hides names |
| `passPlay`, `noTackle`, `pursuit` | after-path behaviour: coverage shadows receivers, defenders whiff instead of tackling, pursuit speed |

Waypoints in `m` are `[x, y]` or `[x, y, arrivalTime]`; arrival times are capped at a human top speed (`VMAX` = 10 yd/s). `{w: s}` waits, `{v: speed}` changes speed. `kind` is one of `route`, `run`, `fake`, `block`, `pp` (pass protection), `rush`, `drop`, `none`, `motion`. When a path ends before the whistle, `finalize()` keeps the player playing (pursuit, blocking, coverage, convoy), and `separate()` keeps markers from hiding each other. Run `npm run check` after any change.

### Playbook plates (`PLATES` in `src/js/plates.js`)

Mount a set with `<div data-plates="key" data-title="Playbook · …" data-sub="…" data-key></div>` (`data-key` adds the symbol legend; `data-cols="3"` forces the narrow grid). Each plate:

| Field | Meaning |
|---|---|
| `t`, `c` | title and caption |
| `v {x0,x1,y0,y1}` | view in yards from the ball; views wider than 30 yd are compressed outside the tackle box |
| `o` | offense `[x, y, fill, label]` drawn as circles. `'C'` labels the center and `'K'` fills a key player |
| `d` | defense `[x, y, letter, key]` |
| `r` | lines `[kind, points, label]` starting at a player. `r` route, `k` key movement (red), `b`/`kb` block (T-bar), `run`/`kr` ball carrier, `m` motion/fake (dotted), `d` defender movement (dashed), `x` rush |
| `z`, `bands`, `targets` | coverage ovals `[cx, cy, rx, ry, label]`, full-width rulebook areas `[low, high]`, ball locations `[x, y]` |
| `n`, `tx` | numbered reads `[x, y, n]`; text `[x, y, text, class, anchor]` |
| `ez`, `ezb`, `lines`, `los`, `s`, `cmp` | end zone above/below, yard lines, line of scrimmage on/off, symbol scale, compression override |

## Sources and method

The [source guide](https://pprvrt.github.io/reading-the-ravens/#sources) pairs a frame of the opening fake with the same instant in the replay. The diagram reuses the opening play’s estimated positions at 1.2 seconds, viewed from the sideline. The [film notes](docs/film-notes.md) document all thirteen manual reconstructions. The matchup lab simulates coverage using simplified rules.

Statistics come from Sharp Football Analysis, FTN Data via nflverse (as published by muffed.ai), NFL Next Gen Stats and team and press reporting. Six expandable sections group the references by topic. The [playbook references](https://pprvrt.github.io/reading-the-ravens/#playbook-sources) include coaching examples and alternative reads. A plate illustrates one call. Terminology, assignments and progressions can vary by team.

Further reading: Pat Kirwan, *Take Your Eye Off the Ball*; Chris B. Brown, *The Essential Smart Football* and *The Art of Smart Football*; Tim Layden, *Blood, Sweat and Chalk*; Bill Walsh, *Finding the Winning Edge*.
