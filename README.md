# Reading the Ravens

An interactive, NYT-style field guide to modern football: animated plays, coverages, fronts and pre-snap reads, explained through the 2026 Baltimore Ravens.

The page is one self-contained HTML file. It has no framework and no runtime dependencies; the only external request is for Google Fonts, and the page falls back to system fonts without them.

*Not affiliated with the Baltimore Ravens or the NFL. Diagrams are schematic; reconstructed plays are labelled with what the sources establish and what is illustrative.*

## Contents

- **Part I · The language of the game.** Chapters 1–10: field, personnel, formations (with tempo and cadence), gaps and the box, defensive fronts (with box and spill), coverage (with Tampa 2, Cover 2 man, and the sky, buzz and cloud rotations), pressure and protection, routes and concepts (with the quick game and play-action), quarterback reads and timing, and the matchup lab.
- **Part II · Ravens offense.** Chapter 11, Doyle's system: perimeter blocking, the zone and gap run game, duo, trap and toss, the read option, RPOs, designed quarterback runs, play-action, the choice route and screens.
- **Part III · Ravens defense.** Chapter 12, Minter's defense (disguise, simulated pressure, the run-defense trade), and Chapter 13, how offenses attack it.
- **Part IV · Reading the game.** Chapters 14–17: before the snap, at the snap, situations (including the red zone and the two-minute drill) and special teams.
- **Glossary and sources.** About 115 glossary terms, each also shown as a hover definition; full source list.

Interactive elements: animated boards with play, pause, scrub and speed controls; a coverage-versus-concept lab (6 coverages × 5 concepts); a blind quarterback drill, seven scored reads with five alternate looks; 38 static playbook plates in ink-on-paper style.

## Layout

```
src/
  head.html        <title>, meta, fonts, base CSS (theme tokens on :root, dark mode)
  editorial.css    cover, chapter spreads, responsive typography and field palettes
  art/             illustrations, vector masthead and local roster headshots
  roster.json      official roster snapshot and source image URLs
  statistics.json  historical chart values, comparison groups and sources
  body.html        the article: chapters, figure mount points, glossary/sources sections
  js/
    engine.js      field geometry, path timing, after-path simulation, spacing, Board and Figure UI
    scenes.js      animated plays (film reconstructions and generic illustrations), lab data, fronts, personnel
    plates.js      static playbook plates (PLATES), quarterback progression scene, glossary additions
    film.js        Film and Playbook palettes, event shortcuts, opening, scored reads and quarterback practice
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
  index.html       the built page, served by GitHub Pages (generated: do not edit by hand)
```

## Build and check

```sh
npm run build          # writes docs/index.html
npm run check          # Node validators (no install needed)
npm run test:browser   # Playwright interaction run (needs: pip install playwright pillow && python3 -m playwright install chromium)
```

Screenshots and frame sheets:

```sh
python3 tests/browser.py shots 390 dark "#f-prog@3.6,[data-plates=quick]"
python3 tests/browser.py frames "#f-prog" 0.5,1.4,2.7,3.6 prog.png "Scramble drill"
```

The validators exit with a failure if the publication is stale, a content check fails, a marker moves too fast, a player stops unexpectedly, labels obscure players, markers overlap for too long or team colors conflict. For a local Chromium installation, set `CHROMIUM_PATH` to the executable before running the browser tests.

## Field studies

Chapter 1 projects the same eleven offensive players onto raised turf and an optional overhead diagram. In Chapter 4 the tackle faces the right guard across the line. Compare their helmet positions at 2i, 2 and 3.

The comparison in Chapter 3 pairs two illustrated endings on one clock. Read 3’s alternate look changes the receiver to a back splitting out. In Chapter 15, compare Gap (pull) and Fake pull at 0.5 seconds, then advance past the exchange.

The raised [sideline view](docs/index.html#sideline) sits directly below the Chapter 11 touchdown replay. It identifies the blocker once the reader answers the question above or plays or scrubs the close-up. It projects three tracks from the same reconstruction and opens at 5.1 seconds. Play runs the whole excerpt at half speed. The alignment, coverage, pressure, route and broadcast drawings are teaching examples.

See the [design notes](design/field-study/notes.md) and [coverage and blocking review](design/field-study/coverage-and-blocking.md) for background.

## Film room

Use the layer menu to isolate routes, coverage or protection. The TV crop is an illustrative view centered on the line. Switching calls in the coverage and line galleries preserves the current time. Expand opens a zoomable dialog. Escape returns to the article.

The eight film studies share one timeline between “Play the snap” in the prompt and the controls below the field. At the pause, the choices take the button’s place. Answering holds the frame until the reader continues. Each set of choices glows briefly when it comes into view, unless the reader prefers reduced motion.

The film studies and quizzes restrict the timeline and hide coaching overlays until the prediction. The quiz score records first attempts for this page visit. The browser stores only the most recent chapter ID for the resume link.

The lab uses authored coaching verdicts and release times. In blind practice the defense is randomized. The spacing readout samples a no-throw replay every tenth of a second from 0.5 through 3.2 seconds. It measures centers of drawn markers, including spacing adjustments. Three yards is a teaching threshold. The selected pass animates to its target without predicting a completion.

## Publishing

The site is published with GitHub Pages from the `docs/` folder.

1. One time: on GitHub, **Settings → Pages → Build and deployment → Deploy from a branch**, branch `main`, folder `/docs`.
2. Each update: edit `src/`, run `npm run build` (and `npm run check`), then commit and push, including `docs/index.html`.

The page appears at `https://<user>.github.io/reading-the-ravens/` a minute or so after each push.

## Editing guide

### Text

Edit `src/body.html`. Chapter numbers are assigned at load time in document order, so a chapter can be added or moved without renumbering; the number in each `<span class="chapnum"><b>N</b>` is a placeholder. Refer to other chapters by link (`<a href="#ch-qb">…</a>`), not by number.

Glossary terms: wrap a word in `<span class="g" data-g="key">word</span>` and define `key` in `GLOSS` (`src/js/init.js`) or `GLOSS_ADD` (`src/js/plates.js`) as `['Title', 'Definition']`. The glossary section is generated from these.

### Statistics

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
| `ball` | events `{t, pass:id, at}` (throw/handoff, caught at `at`) and `{t, hold:id}` |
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
| `o` | offense `[x, y, fill, label]`: `fill` = `'C'` for the center square, `'K'` for a filled (key) player |
| `d` | defense `[x, y, letter, key]` |
| `r` | lines `[kind, points, label]`: `r` route, `k` key route (red), `b` block (T-bar), `run`/`kr` ball carrier, `m` motion/fake (dotted), `d` defender movement (dashed), `x` rush |
| `z` | zones `[cx, cy, rx, ry, label]` |
| `n`, `tx` | numbered reads `[x, y, n]`; text `[x, y, text, class, anchor]` |
| `ez`, `ezb`, `lines`, `los`, `s`, `cmp` | end zone above/below, yard lines, line of scrimmage on/off, symbol scale, compression override |

## Sources and method

Statistics come from Sharp Football Analysis, FTN Data via nflverse (as published by muffed.ai), NFL Next Gen Stats and team and press reporting, all listed in the page. The matchup lab is a rules-based simulation, not tracking data.

Further reading: Pat Kirwan, *Take Your Eye Off the Ball*; Chris B. Brown, *The Essential Smart Football* and *The Art of Smart Football*; Tim Layden, *Blood, Sweat and Chalk*; Bill Walsh, *Finding the Winning Edge*.
