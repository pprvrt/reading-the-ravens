# Stills in the article

All eleven WebP images in `src/art/film/` are crops of the supplied coaches film. The timestamps below are seconds into the individual recording. The game clock in the article identifies the snap. The gold circles and clocks are separate from the images.

| Chapter | Play | Recording | Frame time | File |
| --- | --- | --- | --- | --- |
| 3 | Indianapolis · Q1 10:27 | 23.21.42 | 5.61 s | `fake.webp` |
| 7 | Indianapolis · Q1 12:40 | 01.00.39 | 6.18 s | `pressure.webp` |
| 11 | Cincinnati · Q1 13:45 | 10.44.59 | 11.63, 13.72 and 14.70 s | `catch.webp`, `cut.webp`, `escape.webp` |
| 13 | Atlanta · Q2 6:30 | 16.27.52 | 33.67 s | `london.webp` |
| 13 | Cincinnati · Q4 12:52 | 16.32.45 | 41.07 and 45.20 s | `dive.webp`, `higgins.webp` |
| 16 | Dallas · Q4 0:23 | 11.47.31 | 7.565 s | `back.webp` |
| 16 | Dallas · Q4 0:14 | 11.49.37 | 8.32 and 9.05 s | `before.webp`, `front.webp` |

# Baltimore at Indianapolis · September 13, 2026

The opening board depicts Baltimore’s first offensive snap, first quarter, 10:27. [Play-by-play](https://nflmeta.org/games/22776) gives the start and spot. In the [nflverse 2026 play-by-play file](https://github.com/nflverse/nflverse-data/releases/download/pbp/play_by_play_2026.csv.gz), game `2026_01_BAL_IND`, play `325`, the pass travels 21 yards downfield and gains 28 more after the catch. [Baltimore’s film review](https://www.baltimoreravens.com/news/ravens-declan-doyle-new-offense-colts-film-breakdown-week-1-2026) supplies the seven-defender observation. The [CBS replay](https://www.baltimoreravens.com/video/lamar-jackson-zay-flowers-huge-passing-play-ravens-colts-week-1-highlights) provides another angle.

## Measuring the sideline view

The supplied coaches-film recording runs 18.42 seconds. Its clock is separate from the broadcast. The ball moves around 4.4 seconds in the recording. The board uses this as time zero. Baltimore attacks toward screen left in the recording and upfield on the board. The near sideline maps to x = 0. Depth is measured from the Baltimore 49.

For the snap, resize the frame at 4.30 s to 1000 × 551. In pixels from the top left, the far hash ticks at midfield and the Indianapolis 40 are near (467,252) and (142,258). The corresponding near ticks are at (470,355) and (132,364). A planar perspective transform maps those four points to (30.08,1), (30.08,11), (23.25,1) and (23.25,11) in yards, using tick centers. Estimate each stance from ground contact and adjust for the size of the marker. At the release, use the same landmarks at (528,204), (283,208), (530,284) and (268,287). Later, use the visible sideline and yard stripes as the camera moves. Extrapolating from the two close hash rows alone becomes unreliable at the edge.

| Recording | Board | Evidence |
| --- | --- | --- |
| 4.3–4.4 s | Snap | Right hash. Henry roughly eight yards deep. Flowers just inside Bateman, both close to the left end of the line. Andrews to the right, Smythe to the left. |
| 5.0 s | +0.6 s | Henry is moving off the right hash, still about seven yards deep. |
| 5.4–5.6 s | +1.0–1.2 s | Jackson extends the ball. Henry passes just outside him, roughly six yards deep. The question freezes near their closest approach. |
| 6.2–6.6 s | +1.8–2.2 s | Henry continues toward the far numbers behind the right tackle while Jackson rolls the other way. |
| 7.7 s | +3.3 s | Jackson near the left hash about seven yards deep. Flowers bending outside roughly 15 yards upfield. |
| 9.5 s | +5.1 s | Flowers near the left boundary at the Indianapolis 30. |
| 10.5–12.3 s | +6.1–7.9 s | Flowers turns back inside. Andrews gets ahead of him. |
| 15.2 s | +10.8 s | Contact near the goal line. The final marker uses the recorded spot at the 2. |

These are hand-estimated waypoints. The film does not resolve every crossing, responsibility, exact foot position or jersey. Blocking and trailing players are interpolated, especially when obscured or out of frame. Spacing adjustments separate overlapping markers. The board follows the recording’s approximate timing. The guide pairs the coaches film frame at 5.61 s with the board at +1.2 s in [Where the facts come from](./#sources). The full recording and CBS footage stay outside the guide.

## Jackson at the Indianapolis 5 · Q1 8:25

Play 396 in the same game file. Second and five, five-yard touchdown to the left. The supplied 00.56.15 recording shows the movement from the sideline. The reverse angle around 15.45 s confirms the starting alignment. With the offense going up the board, the near sideline is x = 0 and the goal line is y = 5. The center is about a yard inside the left hash. [Baltimore’s breakdown](https://www.baltimoreravens.com/news/ravens-declan-doyle-new-offense-colts-film-breakdown-week-1-2026) identifies the blocks and the read.

| Recording | Board | Evidence |
| --- | --- | --- |
| 4.60 s | Snap | Stanley (79) is outside the right tackle. Hibner (88) is left of the guard. Smythe (80) is behind the right side. |
| 5.50 s | +0.90 s | Key turns inside. Henry closes on Jackson as Smythe crosses behind the line. |
| 6.20 s | +1.60 s | Jackson separates to the left. Key follows Henry. |
| 7.50 s | +2.90 s | Smythe meets Gardner outside. Jackson is still about five yards behind the line. |
| 8.15 s | +3.55 s | Jackson bends upfield with the safety coming across. |
| ~9.25 s | +4.65 s | The ball crosses inside the left pylon. |

## Hamilton’s pressure at the Baltimore 31 · Q1 12:40

Play 162, second and eight. The supplied 01.00.39 recording shows Indianapolis moving right, so the far sideline is x = 0. The center is at the right hash, x ≈ 30. The reverse angle around 11.4 s looks from the defense toward the offense. Hamilton and Robinson appear on the left of that image. [Filmstudy Baltimore](https://www.filmstudybaltimore.com/defensive-notes-week-1-2026/) describes the protection and rush. The play record credits Robinson with the hit and Washington with the breakup on a pass intended for Downs.

| Recording | Board | Evidence |
| --- | --- | --- |
| 3.20 s | −1.60 s | Jones alone in shotgun. Hamilton moves down outside the right tackle. |
| ~4.80 s | Snap | The ball is down at 4.69 s and moving by 4.96 s. |
| 5.60 s | +0.80 s | Travis turns in toward Hamilton. Robinson is outside him. Washington has stepped toward the left guard. |
| 6.25 s | +1.45 s | Robinson rounds the edge as Washington backs away from the guard. |
| ~6.85 s | +2.05 s | Jones releases as Robinson closes. |
| ~7.05 s | +2.25 s | Washington gets a hand on the throw near the Baltimore 30. The ball trace ends here. |

Both boards interpolate manually estimated positions between frames. The board separates overlapping markers for readability. Interior contact, distant receivers and players leaving the camera frame have the greatest uncertainty. The positions describe visible movement. They cannot establish the exact coverage call or what a player was looking at.

## Flowers from the backfield · Q2 7:04

Play 1460, second and nine from the Baltimore 46. The 01.22.05 recording shows the sideline angle. As in the Henry clip below, the offense moves right on screen. The far sideline is board x = 0. Time is elapsed recording time from the snap. The playback speed of the source footage is unverified.

At 5.67 s in an 820 × 440 frame, the midfield stripe crosses the hash rows near (450, 133) and (450, 202). The Baltimore 45 crosses near (347, 135) and (343, 202). Jackson starts close to the left hash with Flowers on his left. Use the yard stripes and sideline as the camera zooms out, then follow the two cuts relative to the hash rows.

| Recording | Board | Evidence |
| --- | --- | --- |
| ~5.55 s | Snap | Jackson in shotgun. Flowers (4) releases from the backfield. |
| 7.20 s | +1.65 s | Carlies closes on Jackson. Haulcy is driving down on the left. |
| ~7.80 s | +2.25 s | Jackson delivers around Carlies as Flowers clears Haulcy. |
| ~8.80 s | +3.25 s | Catch near the Indianapolis 47. The ball is difficult to see, so the play record anchors the depth. |
| 10.55 s | +5.00 s | Flowers has crossed the logo toward the right hash and starts back left. |
| 12.55 s | +7.00 s | He cuts through the pursuit near the Indianapolis 30. |
| 14.55 s | +9.00 s | Lane (6) engages the corner near the left numbers. |
| ~16.05 s | +10.50 s | Flowers reaches the goal line. |

The nflverse play record splits the 54 yards into seven air yards and 47 after the catch. Next Gen Stats reports 48 after the catch in [Baltimore’s review](https://www.baltimoreravens.com/news/ravens-declan-doyle-new-offense-colts-film-breakdown-week-1-2026). The review identifies the pump fake, rush and block. It describes the choice route as a likely interpretation. The board cannot establish the route options.

## Henry to the left pylon · Q2 5:12

Play 1648, first and ten at the Indianapolis 32. In the 01.20.17 recording, the Indianapolis 30 and 40 cross the far hash row near (484, 290) and (175, 325) in the 1080 × 580 frame at 7.27 s. Henry is near the 39. The near hash row and the left sideline provide lateral scale. The camera pans and zooms, so later anchors use the visible stripes, the first-down line at the 22 and the pylon.

| Recording | Board | Evidence |
| --- | --- | --- |
| ~7.30 s | Snap | Smythe (80) is already moving in from the right wing. Jackson is under center. |
| 8.40 s | +1.10 s | Henry takes the handoff well behind the line. |
| 9.45 s | +2.15 s | Henry turns upfield inside Stanley’s block. His feet are partly obscured here. |
| 11.00 s | +3.70 s | Bateman (7) has met the first safety. Moore (17) is crossing from the right toward No. 0. |
| 12.30 s | +5.00 s | Moore gets between the safety and Henry. |
| 13.40 s | +6.10 s | Henry runs outside the block near the left sideline. |
| ~14.50 s | +7.20 s | Henry crosses just inside the pylon. |

Baltimore’s review credits both receivers. The play record describes the run as left tackle. Interior assignments, contact points and trailing paths after players leave the sideline view are estimates. Both touchdown boards use timed waypoints for all 22 players and stop shortly after the scoring frame.

# Tennessee at Baltimore · Week 4

The two recordings show the sideline angle. The [nflverse play record](https://github.com/nflverse/nflverse-data/releases/download/pbp/play_by_play_2026.csv.gz) for game `2026_04_TEN_BAL` supplies the spots and possession changes. [Filmstudy Baltimore’s review](https://www.filmstudybaltimore.com/defensive-notes-week-4-2026/) identifies the pressure, deflection, missed interception and recovery. As above, board time follows the recording from the estimated snap. It does not measure real-time player speed.

## Simpson interception · Q1 14:18

Play 93, first and ten at the Baltimore 43. Tennessee attacks screen left in the 01.25.29 recording. The near sideline maps to x = 0. Keep that axis fixed after the interception. At 15.77 s in a 1080 × 580 frame, the near hash row intersects the Baltimore 40 near (580, 299) and midfield near (920, 321). The center is near that hash. Follow the return with the yard stripes and near sideline as the camera pans.

| Recording | Board | Evidence |
| --- | --- | --- |
| ~15.92 s | Snap | No. 82 is crossing behind the line. Ward turns to Pollard. |
| 19.57 s | +3.65 s | Green is outside the left tackle. Simpson closes from behind Pollard. |
| ~19.77 s | +3.85 s | Ward flips the ball toward the middle under pressure. |
| ~20.22 s | +4.30 s | The pass glances off Pollard. The ball changes direction without a reception. |
| ~20.77 s | +4.85 s | Simpson takes possession at the Baltimore 39. |
| 23.17 s | +7.25 s | The return crosses midfield toward the near boundary. |
| 25.22 s | +9.30 s | Schlottmann forces Simpson out at the Tennessee 37, a 24-yard return. |

## Hamilton forced fumble · Q2 0:46

Play 2079, second and ten at the Tennessee 30. Tennessee attacks screen right in the 01.31.27 recording, so the near sideline is the offense’s right. Use the Tennessee 30 at the snap, the midfield logo during Tate’s crossing route and the Baltimore 40 and 35 at the boundary. The two No. 14s are Tate in white and Hamilton in purple.

| Recording | Board | Evidence |
| --- | --- | --- |
| ~9.95 s | Snap | Ward in shotgun. Tate releases from the left. |
| ~13.70 s | +3.75 s | Ward throws across the field as Hawkins drives toward the route. |
| ~15.70 s | +5.75 s | Tate has the ball near the Baltimore 47. The play record splits the gain into 23 air yards and 10 after the catch. Filmstudy estimates 22 and 11. |
| 15.90 s | +5.95 s | Hamilton trails Tate. Starks is deeper along the boundary. |
| ~18.15 s | +8.20 s | Hamilton forces the ball out at the Baltimore 37 after a 33-yard gain. |
| ~18.75 s | +8.80 s | Starks recovers at the Baltimore 35. |

The wide shot cannot resolve the exact instant of each touch or the bounce under the players. The board interpolates the tip and loose ball between visible players using the recorded spots. Routes away from the action, overlapping linemen and individual assignments are less certain.

# Baltimore at Atlanta · October 11, 2026

## London’s crossing route · Q2 6:30

Third and three at the Atlanta 29. Match game `2026_05_BAL_ATL`, play `1444`, in the [nflverse play-by-play](https://github.com/nflverse/nflverse-data/releases/tag/pbp) and [FTN charting](https://github.com/nflverse/nflverse-data/releases/tag/ftn_charting). FTN records a shotgun snap on the right hash and three pass rushers. The play record splits the 25 yards into 21 through the air and four after the catch.

In the 16.27.52 recording Atlanta moves left on the wide shot. The far sideline is the offense’s right. Use the hashes and five-yard stripes to map the field as the camera moves, then check the front against the view from behind Penix. The board starts 0.8 seconds before the snap, after Bijan Robinson (7) moves in from the left.

| Sideline | End zone | Board | Evidence |
| --- | --- | --- | --- |
| ~7.7 s | ~28.7 s | Snap | Five linemen block Green (15), Campbell (93) and Robinson (95). London (5) starts left of the ball. |
| ~10.7 s | ~31.7 s | +3.0 s | Pause as London crosses the right hash. Hamilton is underneath him and Starks is deeper inside. |
| ~10.8 s | ~31.8 s | +3.1 s | Penix throws toward the right boundary. |
| ~12.65 s | ~33.67 s | +4.95 s | London catches near midfield with Wiggins (2) reaching up beside him. |
| ~13.6 s | ~34.6 s | +5.9 s | London steps out at the Baltimore 46. |

The end-zone frame shows Wiggins in the air. FTN does not classify the pass as contested. The diagram estimates the separation between the two players and the paths of defenders outside the moving camera frame.

# Cincinnati at Baltimore · October 25, 2026

## Flowers’ screen · Q1 13:45

Third and nine at the Cincinnati 48. The [NFL gamebook](https://www.nflgsis.com/2026/REG/07/60274/Gamebook.pdf#page=14) identifies Huntley’s short pass to the right. The [nflverse play record](https://github.com/nflverse/nflverse-data/releases/tag/pbp), game `2026_07_CIN_BAL`, play `132`, credits Flowers with 53 yards after the catch on a 48-yard touchdown. That puts the catch near the Baltimore 47, fourteen yards short of the line to gain at the Cincinnati 39.

The 10.44.59 recording looks out from Cincinnati’s end zone. Baltimore moves toward the camera. Reverse both axes for the board, with Baltimore’s right on the right and the Cincinnati 48 at zero depth. In a 1000 × 556 frame just before the snap, the ball is near (404, 295). The hash rows cross midfield near x = 60 and x = 405. Follow the hash marks and five-yard stripes as the camera pans and zooms. The [Ravens’ highlight](https://www.baltimoreravens.com/video/zay-flowers-highlight-touchdown-ravens-bengals-screen-2026) shows the receivers outside the initial crop. Align the two views at the snap and the catch. The broadcast replay runs at a different speed.

| Recording | Board | Evidence |
| --- | --- | --- |
| ~5.7–7.8 s | −3.9 to −1.8 s | Hill (43) crosses behind Huntley (5) and sets to his left. |
| ~9.62 s | Snap | Shotgun on the left hash. Flowers (4) starts behind Walker (81) on the right. |
| ~11.0 s | +1.4 s | Huntley releases. Rosengarten (70) and John Simpson (74) move to the right. |
| ~11.6 s | +2.0 s | Flowers takes the pass behind the line and turns upfield. |
| ~13.17 s | +3.55 s | Pause as Rosengarten meets Cook (6) outside. Knight (44) and Battle (27) are moving across the field. |
| ~13.7 s | +4.1 s | Flowers emerges inside his guard near the right hash. |
| ~14.5 s | +4.9 s | Flowers reaches the Cincinnati 39. No. 38 is closing from the other side. |
| ~18.65 s | +9.0 s | Flowers crosses the goal line to the right of the hash marks. |

The positions are hand estimates. The other angle helps locate the receivers and identify blocks. The linemen overlap at midfield and the camera loses several trailing players. Their paths between sightings and after they leave the frame are approximate. The diagram shows the paths of the blocks without assigning a specific blocking rule. The three end-zone frames below the replay show the catch, the cut and the first down.

## Burrow escapes · Q4 12:52

Second and six at the Cincinnati 33. The [gamebook](https://www.nflgsis.com/2026/REG/07/60274/Gamebook.pdf#page=12) records a 44-yard completion to Higgins. The [play record](https://github.com/nflverse/nflverse-data/releases/tag/pbp) for `2026_07_CIN_BAL`, play `2990`, credits 28 air yards and 16 after the catch. [FTN](https://github.com/nflverse/nflverse-data/releases/tag/ftn_charting) charts the right hash and four rushers. [Filmstudy Baltimore](https://www.filmstudybaltimore.com/defensive-notes-week-7-2026/) charts no three-man rushes in 31 Cincinnati dropbacks.

Cincinnati moves right in the 16.32.45 sideline view. The far boundary is the offense’s left. Use the Cincinnati 30 and 35 for the pocket, the midfield stripe for Higgins’s turn and the Baltimore 40 for the catch. The end-zone camera faces Burrow, so his escape to the left appears to the right of that frame.

| Sideline | End zone | Board | Evidence |
| --- | --- | --- | --- |
| ~10.3 s | ~38.3 s | Snap | Hendrickson (91) drops. Simpson (32) steps back, then loops to Burrow’s right as the fourth rusher. |
| ~13.0 s | ~41.07 s | +2.7 s | Simpson dives near the Cincinnati 25. Burrow steps away to his left. |
| ~14.4 s | ~42.4 s | +4.1 s | Pause as Higgins (5) crosses the midfield logo moving right. He turns upfield and bends left. |
| ~15.5 s | ~43.5 s | +5.2 s | Burrow throws on the move. |
| ~17.15 s | ~45.2 s | +6.85 s | Higgins gathers the pass near the Baltimore 39. Humphrey (44) closes from inside. |
| ~18.4 s | ~46.4 s | +8.1 s | Higgins breaks free of Humphrey. |
| ~21.1 s | ~49.1 s | +10.8 s | Martin (38) and Hamilton (14) finish the tackle at the Baltimore 23. |

The two missed tackles and the count by half (one before halftime, ten after) come from Ken McKusick’s film review. [Baltimore’s Week 3 report](https://www.baltimoreravens.com/news/ravens-defense-chasing-consistency-through-week-3-jesse-minter-kyle-hamilton-missed-tackles-cowboys) gives Minter’s earlier comments on tackling technique. The angles show the escape and the contact at the catch. They cannot establish each defender’s assignment. The paths in both reconstructions are hand estimates, with small spacing adjustments where markers would overlap.

# Baltimore at Dallas · September 27, 2026

## Twenty-three seconds in Rio · Q4

The [NFL gamebook, page 16](https://www.nflgsis.com/2026/REG/03/60222/Gamebook.pdf#page=16) gives the spots, clock, pass defense, tackle and timeouts. The corresponding [nflverse play records](https://github.com/nflverse/nflverse-data/releases/tag/pbp) are 4420, 4489 and 4569 in `2026_03_BAL_DAL`. The two angles in each recording show a single play. The game clock is distinct from the recording times below. Each board starts its own clock at the snap.

| Recording and play | Sideline view | End-zone view | Board |
| --- | --- | --- | --- |
| 11.47.31 · 0:23 · Fade | Snap ~5.1 s, release ~6.3 s, contest ~7.7 s | Snap ~17.0 s, release ~18.2 s, contest ~19.7 s | Pause +1.15 s, release +1.2 s, breakup ~+2.7 s |
| 11.49.37 · 0:14 · Quick out | Snap ~6.7 s, break ~8.5 s, separation ~8.9 s | Snap ~19.7 s, release ~21.5 s | Pause +1.65 s, release +1.8 s, separation ~+2.15 s |
| 11.51.15 · 0:07 · Completion | Snap ~5.7 s, release ~9.15 s, catch ~10.8 s | Snap ~19.6 s, release ~23.0 s, catch ~24.7 s | Pause +3.35 s, release +3.4 s, catch +5.05 s |

**Dallas at the two and the five.** On each play the front and back right pylons, goal line and hash marks establish the ground plane. The front pylon is two yards beyond the first snap and five beyond the second. The end-zone view helps place the linemen and time Prescott’s release. On first down the gamebook credits Wiggins with the breakup. On third down the film shows Pickens separating toward the front corner after the release. [Prescott and Brian Schottenheimer described the decision to throw it away](https://www.nfl.com/news/how-the-cowboys-let-one-slip-away-against-the-ravens-in-brazil). The exact point of contact and the paths out of bounds are estimates. Neither board gives Pickens possession.

**Baltimore at its 35.** Follow the yard stripes and hash marks as the sideline camera pans. The end-zone view places Flowers between Bateman and Andrews and shows the gap between the underneath defender and the deep safety. The completion at the Dallas 38 accounts for all 27 yards. The board ends with the [timeout Jackson called with one second left](https://www.baltimoreravens.com/news/lamar-jackson-zay-flowers-last-second-play-ravens-cowboys-week-3). Its on-screen timing is approximate.

The markers interpolate between manually estimated waypoints. Bodies in the line, the far side of the field and the ends of routes outside the crop are less certain. An unreadable outside corner is labeled CB. The board separates overlapping markers, so the distance between two markers in contact is exaggerated. The sideline stills are cropped to keep the corresponding pylon in view.
