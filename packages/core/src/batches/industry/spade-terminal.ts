// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'spade-terminal': 'industry',
  'cable-lug': 'industry',
  'cable-tie': 'industry',
  'heat-shrink-tube': 'industry',
  'electrical-tape': 'industry',
  'grounding-rod': 'industry',
  'ceiling-rose': 'industry',
  'lamp-holder': 'industry',
  'dimmer-switch': 'industry',
  'rocker-switch': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'spade-terminal': (p) => [
    path(
      'M7 2.5L9.5 2.5L9.5 6.5C9.5 9.5 14.5 9.5 14.5 6.5L14.5 2.5L17 2.5L17 8C17 10.8 15 12.5 14.5 13L9.5 13C9 12.5 7 10.8 7 8Z',
    ),
    rect(9.5, 13, 5, 5.5, R(0.5, p, 2.5)),
    path('M12 18.5L12 21.5'),
  ],
  'cable-lug': (p) => [
    rect(7.5, 2.5, 9, 9, R(4, p, 4.5)),
    round(12, 7, 1.5, p),
    poly(
      [
        [9.5, 11.5],
        [14.5, 11.5],
        [16, 13.5],
        [16, 17.5],
        [8, 17.5],
        [8, 13.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M10 17.5L10 21.5'),
    path('M14 17.5L14 21.5'),
  ],
  'cable-tie': (p) => [
    path('M15 17C18.5 16 20.5 13.5 20.5 10C20.5 6 16.7 3 12 3S3.5 6 3.5 10S6.5 17 10 18'),
    rect(10, 15.5, 5, 5, R(1, p, 2.5)),
    path('M15 19L21.5 19'),
  ],
  'heat-shrink-tube': (p) => [
    rect(7, 4.5, 10, 7, R(1.5, p, 3.5)),
    path('M2.5 8L7 8'),
    path('M17 8L21.5 8'),
    path('M8 15C7 16.5 9 18 8 20'),
    path('M12 15C11 16.5 13 18 12 20'),
    path('M16 15C15 16.5 17 18 16 20'),
  ],
  'electrical-tape': () => [
    path('M8.5 3.5C11.8 3.5 14.5 7.3 14.5 12S11.8 20.5 8.5 20.5S2.5 16.7 2.5 12S5.2 3.5 8.5 3.5Z'),
    path('M8.5 9C9.6 9 10.5 10.3 10.5 12S9.6 15 8.5 15S6.5 13.7 6.5 12S7.4 9 8.5 9Z'),
    path('M8.5 3.5L15.5 3.5C18.8 3.5 21.5 7.3 21.5 12S18.8 20.5 15.5 20.5L8.5 20.5'),
  ],
  'grounding-rod': (p) => [
    path('M12 2.5L12 21.5'),
    rect(10, 5.5, 4, 3.5, R(0.5, p, 1.75)),
    path('M2.5 12.5L21.5 12.5'),
    path('M14 7L16.5 7C18.5 7 19.5 5.5 19.5 3.5'),
    path('M6 16L8 16'),
    path('M16 16L18 16'),
    path('M6.5 19.5L8.5 19.5'),
    path('M15.5 19.5L17.5 19.5'),
  ],
  'ceiling-rose': (p) => [
    path('M3 3.5L21 3.5'),
    path('M6 3.5C6 8 8.5 10 12 10S18 8 18 3.5'),
    path('M12 10L12 16.5'),
    rect(9.5, 16.5, 5, 5, R(1.5, p, 2.5)),
  ],
  'lamp-holder': (p) => [
    path('M12 2.5L12 5.5'),
    rect(9, 5.5, 6, 4.5, R(1.5, p, 2.25)),
    rect(7, 10, 10, 8, R(1.5, p, 4)),
    path('M7 14L17 14'),
    path('M9.5 18C9.5 22 14.5 22 14.5 18'),
  ],
  'dimmer-switch': (p) => [
    rect(3, 3, 18, 18, R(3, p, 9)),
    round(12, 13.5, 4, p),
    path('M12 13.5L9.17 10.67'),
    path('M7.5 8C10 5.5 14 5.5 16.5 8'),
  ],
  'rocker-switch': (p) => [
    rect(4, 2.5, 16, 19, R(3, p, 8)),
    rect(7.5, 5.5, 9, 13, R(1.5, p, 4.5)),
    path('M7.5 12L16.5 12'),
    path('M12 7.5L12 9.5'),
    round(12, 15.5, 1, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'spade-terminal': P(3, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'cable-lug': P(5, ['press'], press(2, [12, 14.5], 0.8)),
  'cable-tie': P(3, ['squeeze'], pop(0, [12, 18], -0.08)),
  'heat-shrink-tube': P(6, ['flicker'], flicker([3, 4, 5], [12, 15])),
  'electrical-tape': P(3, ['turn'], swing(ALL, [12, 12], 15)),
  'grounding-rod': P(8, ['press'], press([0, 1, 3], [14.75, 21.5], 1)),
  'ceiling-rose': P(4, ['swing'], swing([2, 3], [12, 10], 12)),
  'lamp-holder': P(5, ['swing'], swing(ALL, [12, 2.5], 10)),
  'dimmer-switch': P(4, ['turn'], swing(2, [12, 13.5], 80)),
  'rocker-switch': P(5, ['press'], press([1, 2, 3, 4], [12, 12], 0.8)),
}
