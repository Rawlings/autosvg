// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'socket-back-box': 'industry',
  'blanking-plate': 'industry',
  'intercom-panel': 'industry',
  'door-chime': 'industry',
  'occupancy-sensor': 'industry',
  'time-switch': 'industry',
  photocell: 'industry',
  'ev-wallbox': 'industry',
  'cable-drum-jack': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'socket-back-box': (p) => [
    rect(3, 4, 18, 16, R(2, p, 8)),
    pline(
      [
        [3, 10],
        [6.5, 10],
        [6.5, 14],
        [3, 14],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [21, 10],
        [17.5, 10],
        [17.5, 14],
        [21, 14],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    round(12, 8.5, 1.5, p),
    round(12, 15.5, 1.5, p),
  ],
  'blanking-plate': (p) => [rect(3, 3, 18, 18, R(3, p, 9)), round(7, 12, 1.5, p), round(17.5, 12, 1.5, p)],
  'intercom-panel': (p) => [
    rect(5.5, 2.5, 13, 19, R(2.5, p, 6.5)),
    round(12, 6.5, 1.5, p),
    path('M9 10.5h6M9 13h6'),
    round(12, 17.5, 2, p),
  ],
  'door-chime': (p) => [
    rect(4.5, 3, 15, 7, R(2, p, 3.5)),
    rect(7, 10, 3.5, 11.5, R(0.5, p, 1.75)),
    rect(13.5, 10, 3.5, 8.5, R(0.5, p, 1.75)),
  ],
  'occupancy-sensor': (p) => [
    path('M2.5 3L21.5 3'),
    path('M7.5 3c0 6.5 9 6.5 9 0'),
    round(12, 13.5, 2.5, p),
    path('M7 21.5c0-6 10-6 10 0'),
    path('M5.5 7.5l-2 3M18.5 7.5l2 3'),
  ],
  'time-switch': (p) => [
    rect(4, 2.5, 16, 19, R(3, p, 8)),
    round(12, 9.5, 5, p),
    path('M12 7.5v2h2'),
    rect(9, 17, 6, 2.5, R(1, p, 1.25)),
  ],
  photocell: (p) => [
    path('M7 18v-4.5a5 5 0 0 1 10 0V18'),
    rect(5, 18, 14, 3.5, R(1, p, 1.75)),
    path('M12 3v2.5M5 6.5L7 8M19 6.5L17 8'),
    round(12, 13.5, 1.5, p),
  ],
  'ev-wallbox': (p) => [
    rect(3.5, 2.5, 12, 14, R(3, p, 6)),
    path('M10.5 6L8 10h3.5L9 14'),
    path('M9.5 16.5V18a3.5 3.5 0 0 0 3.5 3.5h3A3 3 0 0 0 19 18.5V12'),
    rect(17.5, 7.5, 3, 4.5, R(1, p, 1.5)),
  ],
  'cable-drum-jack': (p) => [
    round(11, 9.5, 7, p),
    round(11, 9.5, 2, p),
    path('M9.59 10.91L5 21.5M12.41 10.91L17 21.5'),
    path('M2.5 21.5L21.5 21.5'),
    path('M18 9.5c0 5 1 8 3.5 9'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'socket-back-box': P(5, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  'blanking-plate': P(3, ['press'], press(ALL, [12, 12], 1)),
  'intercom-panel': P(4, ['press'], pop(3, [12, 17.5], 0.2)),
  'door-chime': P(3, ['swing'], swing(1, [8.75, 10], 6), swing(2, [15.25, 10], -6)),
  'occupancy-sensor': P(5, ['flicker'], flicker(4, [12, 9])),
  'time-switch': P(4, ['turn'], swing(2, [12, 9.5], 30)),
  photocell: P(4, ['flicker'], flicker(2, [12, 5.5])),
  'ev-wallbox': P(4, ['zap'], pop(1, [9.5, 10], 0.15)),
  'cable-drum-jack': P(5, ['turn'], swing([0, 1], [11, 9.5], 15)),
}
