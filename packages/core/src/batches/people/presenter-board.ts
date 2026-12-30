// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, pulse, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'presenter-board': 'people',
  'mentoring-pair': 'people',
  'headhunting-target': 'people',
  'work-anniversary-ribbon': 'people',
  'retirement-chair': 'people',
  'vacation-suitcase-tag': 'people',
  'sick-day-thermometer': 'people',
  timesheet: 'people',
  'shift-schedule': 'people',
  'work-from-home': 'people',
}

export const recipes: Record<string, Recipe> = {
  'presenter-board': (p) => [
    rect(10.5, 3, 11, 11, R(1.5, p, 5.5)),
    path('M13 11L15.5 8.5L17 10L19 6.5'),
    round(5.5, 7.5, 2.5, p),
    path('M2.5 21v-5.5a3 3 0 0 1 6 0V21'),
    path('M8.5 15L10.5 12.5'),
  ],
  'mentoring-pair': (p) => [
    round(8, 7.5, 3.5, p),
    path('M2.5 21v-1.5a5.5 5.5 0 0 1 11 0V21'),
    round(18.5, 14, 2.5, p),
    path('M15.5 21v-.5a3 3 0 0 1 6 0v.5'),
    poly(
      [
        [14, 3],
        [21.5, 3],
        [21.5, 8.5],
        [18, 8.5],
        [15.5, 10.5],
        [15.5, 8.5],
        [14, 8.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  'headhunting-target': (p) => [
    round(12, 12, 7.5, p),
    path('M12 2.5v3.5M12 18v3.5M2.5 12H6M18 12h3.5'),
    round(12, 10, 2.5, p),
    path('M8.5 16c.5-4 6.5-4 7 0'),
  ],
  'work-anniversary-ribbon': (p) => [
    round(12, 9, 6.5, p),
    rect(8.5, 7.5, 7, 5, R(1, p, 2.5)),
    path('M10.5 7.5V5.5h3v2'),
    path('M7.65 13.83L6 21.5L9 20L11 21.5L12 15.5'),
    path('M16.35 13.83L18 21.5L15 20L13 21.5L12 15.5'),
  ],
  'retirement-chair': (p) => [
    path('M6 3L8.5 14L18 14L18 19.9'),
    path('M8.5 14L7 20.2'),
    pline(
      [
        [7.5, 9.5],
        [18, 9.5],
        [18, 14],
      ],
      [0, 1.5, 0],
      p,
    ),
    path('M3 18c4.5 4 13.5 4 18 0'),
  ],
  'vacation-suitcase-tag': (p) => [
    rect(3, 7.5, 14, 13.5, R(2.5, p, 6.75)),
    path('M7 7.5V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2.5'),
    path('M7 7.5L7 21'),
    path('M13 7.5L13 21'),
    poly(
      [
        [19, 11],
        [21.5, 13.5],
        [21.5, 19],
        [17, 19],
        [17, 13.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M13 4.5C17 4.5 19 7 19.03 11.5'),
  ],
  'sick-day-thermometer': (p) => [
    rect(2.5, 5, 10, 15, R(2.5, p, 5)),
    path('M2.5 10L12.5 10'),
    path('M5.5 3L5.5 6.5'),
    path('M9.5 3L9.5 6.5'),
    path('M16 15V5a2 2 0 0 1 4 0v10a3.5 3.5 0 1 1-4 0z'),
    path('M18 9L18 17.5'),
  ],
  timesheet: (p) => [
    pline(
      [
        [10, 21],
        [4, 21],
        [4, 3],
        [18, 3],
        [18, 9],
      ],
      [0, 2.5, 2.5, 2.5, 0],
      p,
    ),
    path('M8 8L14 8'),
    path('M8 12L10.5 12'),
    round(16, 16.5, 5, p),
    path('M16 14L16 16.5L18 16.5'),
  ],
  'shift-schedule': (p) => [
    rect(3, 5, 18, 16, R(2.5, p, 8)),
    path('M3 9.5L21 9.5'),
    path('M8 3L8 6.5'),
    path('M16 3L16 6.5'),
    path('M12 9.5L12 21'),
    round(7.5, 15, 2, p),
    path('M18 16.5a3 3 0 1 1-2.5-4.5c-.7 2 .5 4 2.5 4.5z'),
  ],
  'work-from-home': (p) => [
    path('M3 11l9-7.5 9 7.5v8.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19.5z'),
    rect(8.5, 10.5, 7, 4.5, R(1, p, 2.25)),
    path('M6.5 17.5L17.5 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'presenter-board': P(
    5,
    ['press'],
    on(1, [13, 11], pulse(1, { t: 0, w: 0.6, y: -1 })),
    on(2, [5.5, 7.5], pulse(1, { t: 0.3, w: 0.6, y: 0.8 })),
  ),
  'mentoring-pair': P(5, ['pop'], pop(4, [14, 9.99], 0.12)),
  'headhunting-target': P(4, ['pop'], pop(ALL, [12, 12], 0.1)),
  'work-anniversary-ribbon': P(5, ['swing'], swing(ALL, [12, 2.5], 6)),
  'retirement-chair': P(4, ['swing'], swing(ALL, [12, 21], 8)),
  'vacation-suitcase-tag': P(6, ['swing'], swing([4, 5], [13, 4.5], 10)),
  'sick-day-thermometer': P(
    6,
    ['rattle'],
    rattle([4, 5], [18, 21.37], 0.8),
    on([0, 1, 2, 3], [7.5, 11.5], pulse(1, { t: 0.4, w: 0.5, y: -0.8 })),
  ),
  timesheet: P(5, ['swing'], swing(4, [16, 16.5], 45)),
  'shift-schedule': P(7, ['pop'], pop([5, 6], [11.75, 15], 0.15)),
  'work-from-home': P(3, ['pop'], pop(1, [12, 15], 0.12)),
}
