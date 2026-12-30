// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, on, P, type PoseSpec, press, ramp, rattle, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  busbar: 'industry',
  'junction-box': 'industry',
  conduit: 'industry',
  'conduit-elbow': 'industry',
  'cable-gland': 'industry',
  'cable-tray': 'industry',
  'cable-reel-stand': 'industry',
  'wire-nut': 'industry',
  'lever-connector': 'industry',
  'ring-terminal': 'industry',
}

export const recipes: Record<string, Recipe> = {
  busbar: (p) => [
    rect(2.5, 4, 19, 6, R(1.5, p, 3)),
    dot(6.5, 7),
    dot(12, 7),
    dot(17.5, 7),
    path('M6.5 10L6.5 20.5'),
    path('M12 10L12 20.5'),
    path('M17.5 10L17.5 20.5'),
  ],
  'junction-box': (p) => [
    rect(5, 5, 14, 14, R(3, p, 7)),
    round(12, 12, 3.5, p),
    path('M2.5 12L5 12'),
    path('M19 12L21.5 12'),
    path('M12 2.5L12 5'),
    path('M12 19L12 21.5'),
  ],
  conduit: (p) => [
    rect(2.5, 8, 11, 8, R(1.5, p, 4)),
    rect(13.5, 7, 3, 10, R(1, p, 1.5)),
    path('M16.5 10C18.5 10 19 6.5 21.5 6'),
    path('M16.5 12L21.5 12'),
    path('M16.5 14C18.5 14 19 17.5 21.5 18'),
  ],
  'conduit-elbow': (p) => [
    path('M5 6L5 11C5 16 9 19.5 14 19.5L18 19.5'),
    path('M11 6L11 11C11 12.5 12.5 13.5 14 13.5L18 13.5'),
    rect(3.5, 2.5, 9, 3.5, R(1, p, 1.75)),
    rect(18, 12, 3.5, 9, R(1, p, 1.75)),
  ],
  'cable-gland': (p) => [
    path('M12 2.5L12 6'),
    rect(8.5, 6, 7, 4.5, R(2, p, 2.25)),
    rect(5.5, 10.5, 13, 5, R(1, p, 2.5)),
    path('M10 10.5L10 15.5'),
    path('M14 10.5L14 15.5'),
    rect(8, 15.5, 8, 4, R(1, p, 2)),
    path('M12 19.5L12 21.5'),
  ],
  'cable-tray': (p) => [
    pline(
      [
        [2.5, 6],
        [4.5, 6],
        [4.5, 18],
        [19.5, 18],
        [19.5, 6],
        [21.5, 6],
      ],
      [0, 1.5, 1.5, 1.5, 1.5, 0],
      p,
    ),
    round(9.5, 15.5, 2.5, p),
    round(14.5, 15.5, 2.5, p),
    round(12, 11, 2.5, p),
  ],
  'cable-reel-stand': (p) => [
    rect(6, 3, 3, 13, R(1, p, 1.5)),
    rect(15, 3, 3, 13, R(1, p, 1.5)),
    rect(9, 6, 6, 7, R(0.5, p, 3)),
    path('M4 9.5L6 9.5'),
    path('M18 9.5L20 9.5'),
    path('M4 9.5L2.5 21'),
    path('M20 9.5L21.5 21'),
    path('M2.5 21L21.5 21'),
  ],
  'wire-nut': () => [
    path('M7 15.5L8.5 6C8.9 3.5 10 2.5 12 2.5S15.1 3.5 15.5 6L17 15.5Z'),
    path('M10.5 7L10 12.5'),
    path('M13.5 7L14 12.5'),
    path('M10 15.5C10 19 14 18 14 21.5'),
    path('M14 15.5C14 19 10 18 10 21.5'),
  ],
  'lever-connector': (p) => [
    rect(3.5, 10.5, 17, 10, R(2, p, 5)),
    path('M5.5 10.5L5.5 4L8.5 4L8.5 10.5'),
    path('M10.5 10.5L10.5 4L13.5 4L13.5 10.5'),
    path('M15.5 10.5L15.5 4L18.5 4L18.5 10.5'),
    dot(7, 15.5),
    dot(12, 15.5),
    dot(17, 15.5),
  ],
  'ring-terminal': (p) => [
    round(12, 7, 4.5, p),
    round(12, 7, 1.5, p),
    rect(9.5, 13.5, 5, 5.5, R(0.5, p, 2.5)),
    path('M12 11.5L12 13.5'),
    path('M12 19L12 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  busbar: P(7, ['flicker'], flicker([4, 5, 6], [12, 10])),
  'junction-box': P(6, ['turn'], press(1, [12, 12], 0.8)),
  conduit: P(5, ['wave'], swing(2, [16.5, 10], -8), swing(4, [16.5, 14], 8)),
  'conduit-elbow': P(4, ['rattle'], rattle(ALL, [12.5, 11.75], 0.8)),
  'cable-gland': P(7, ['turn'], press([1, 2, 3, 4], [12, 15.5], 0.8)),
  'cable-tray': P(4, ['rattle'], rattle([1, 2, 3], [12, 18], 0.8)),
  'cable-reel-stand': P(8, ['turn'], rattle(2, [12, 9.5], 0.8)),
  'wire-nut': P(5, ['turn'], swing(ALL, [12, 12], 14)),
  'lever-connector': withStates(
    P(7, ['press', 'open'], swing(1, [5.5, 10.5], -25), on(1, [5.5, 10.5], ramp(2, { r: -35 }))),
    ['open'],
  ),
  'ring-terminal': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
}
