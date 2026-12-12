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

These are hand-estimated waypoints. The film does not resolve every crossing, responsibility, exact foot position or jersey. Blocking and trailing players are interpolated, especially when obscured or out of frame. Spacing adjustments separate overlapping markers. The board follows the recording’s approximate timing. Neither the recording nor broadcast frames are distributed with the guide.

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
