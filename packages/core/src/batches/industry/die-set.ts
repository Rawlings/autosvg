// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'die-set': 'industry',
  'jig-fixture': 'industry',
  'work-cell-fence': 'industry',
  'light-curtain': 'industry',
  'andon-light': 'industry',
  'stack-light': 'industry',
  'foot-pedal-switch': 'industry',
  'two-hand-control': 'industry',
  'teach-pendant': 'industry',
  'vision-camera': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'die-set': (p) => [
    rect(3, 4, 18, 4.5, R(1, p, 2.25)),
    rect(3, 16.5, 18, 4.5, R(1, p, 2.25)),
    path('M6 8.5v8M18 8.5v8'),
    rect(9.5, 8.5, 5, 4, R(0.5, p, 2)),
    path('M9.5 16.5L14.5 16.5'),
  ],
  'jig-fixture': (p) => [
    rect(2.5, 15, 19, 4, R(1, p, 2)),
    rect(7.5, 9.5, 9, 5.5, R(0.75, p, 2.75)),
    pline(
      [
        [4, 15],
        [4, 5.5],
        [10, 5.5],
        [10, 9.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    pline(
      [
        [20, 15],
        [20, 5.5],
        [14, 5.5],
        [14, 9.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    dot(7, 17),
    dot(17, 17),
  ],
  'work-cell-fence': () => [
    path('M3.5 3v18M20.5 3v18'),
    rect(3.5, 5, 17, 13, 0),
    path('M9.2 5v13M14.8 5v13'),
    path('M3.5 11.5L20.5 11.5'),
    path('M2 21h3M19 21h3'),
  ],
  'light-curtain': (p) => [
    rect(3, 3, 4, 18, R(1.5, p, 2)),
    rect(17, 3, 4, 18, R(1.5, p, 2)),
    path('M10.5 7L9.5 7M13.5 7L13.5 7M9.5 12L9.5 12M13.5 12L13.5 12M9.5 17L9.5 17M13.5 17L13.5 17'),
  ],
  'andon-light': (p) => [
    rect(2.5, 8, 19, 8.5, R(2, p, 4.25)),
    round(7, 12.5, 2, p),
    round(12, 12.5, 2, p),
    round(17, 12.5, 2, p),
    path('M6 8V3M18 8V3'),
    path('M12 16.5L12 21'),
  ],
  'stack-light': () => [
    path('M8.5 6c0-2 1.5-3 3.5-3s3.5 1 3.5 3v10h-7z'),
    path('M8.5 7.5h7M8.5 11.5h7'),
    path('M12 16L12 21'),
    path('M8 21L16 21'),
    path('M5 9.5H3M19 9.5h2'),
  ],
  'foot-pedal-switch': (p) => [
    rect(3, 17, 16, 4, R(1.5, p, 2)),
    path('M5.5 17L5.5 11C5.5 6.5 8.5 4 12 4S18.5 6.5 18.5 11L18.5 17.25'),
    path('M8.5 11.5L15.5 15'),
    path('M12 13.25L12 17'),
    path('M19 19h.5c1.5 0 2 .8 2 2'),
  ],
  'two-hand-control': (p) => [
    rect(2.5, 11.5, 19, 6, R(2, p, 3)),
    path('M4.5 11.5V10c0-2 1.5-3 3-3s3 1 3 3v1.5'),
    path('M13.5 11.5V10c0-2 1.5-3 3-3s3 1 3 3v1.5'),
    path('M12 17.5L12 21'),
    path('M7 21L17 21'),
    path('M7.5 2.5V4M16.5 2.5V4'),
  ],
  'teach-pendant': (p) => [
    rect(5, 4.5, 14, 15, R(3, p, 7)),
    rect(8, 7.5, 8, 6, R(1, p, 3)),
    path('M14 2L17 2'),
    path('M15.5 2L15.5 4.5'),
    path('M8.5 16.5h0M12 16.5h0M15.5 16.5h0'),
    path('M12 19.5c0 2 1.5 2 3 2h3'),
  ],
  'vision-camera': (p) => [
    rect(7.5, 2.5, 9, 7, R(1.5, p, 3.5)),
    rect(9.5, 9.5, 5, 3, R(0.5, p, 1.5)),
    path('M9.5 14.5L6 18M14.5 14.5L18 18'),
    rect(8.5, 17.5, 7, 3.5, R(0.75, p, 1.75)),
    path('M3 21L21 21'),
    dot(12, 6),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'die-set': P(5, ['press'], press([0, 3], [12, 4], 2)),
  'jig-fixture': P(6, ['press'], press([2, 3], [12, 5.5], 1)),
  'work-cell-fence': P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'light-curtain': P(3, ['flicker'], flicker(2, [11.5, 12])),
  'andon-light': P(6, ['flicker'], flicker(1, [7, 12.5])),
  'stack-light': P(5, ['flicker'], flicker(4, [12, 9.5])),
  'foot-pedal-switch': P(5, ['press'], swing(2, [15.5, 15], -10)),
  'two-hand-control': P(6, ['press'], press([1, 2], [12, 11.5], 1.2)),
  'teach-pendant': P(6, ['rattle'], rattle(ALL, [12, 11.75], 0.8)),
  'vision-camera': P(6, ['flicker'], flicker(2, [12, 14.5])),
}
