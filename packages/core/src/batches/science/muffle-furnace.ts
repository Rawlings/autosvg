// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, pop, press, pulse, rattle, stagger } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'muffle-furnace': 'science',
  'drying-oven': 'science',
  'ultrapure-water-unit': 'science',
  'peristaltic-pump': 'science',
  'syringe-pump': 'science',
  'filter-unit': 'science',
  viscometer: 'science',
}

export const recipes: Record<string, Recipe> = {
  'muffle-furnace': (p) => [
    rect(3, 3.5, 18, 15.5, R(2.5, p, 7.75)),
    rect(6.5, 7, 11, 9, R(1, p, 4.5)),
    path(
      'M12 8.8C12.3 10.6 14.3 11.2 14.3 13.1A2.3 2.3 0 0 1 9.7 13.1C9.7 12.1 10.2 11.5 10.7 11.1C10.8 11.8 11.1 12.1 11.5 12.2C11.2 10.9 11.5 9.8 12 8.8Z',
    ),
    path('M6 19L6 21.5'),
    path('M18 19L18 21.5'),
  ],
  'drying-oven': (p) => [
    rect(4, 2.5, 16, 19, R(2.5, p, 8)),
    path('M4 7L20 7'),
    dot(7.5, 5),
    dot(10.5, 5),
    rect(7, 9.5, 10, 9.5, R(1.5, p, 4.75)),
    path('M10 16.5C9 15.3 11 14.2 10 12.7'),
    path('M14 16.5C13 15.3 15 14.2 14 12.7'),
  ],
  'ultrapure-water-unit': (p) => [
    rect(3, 3, 10, 18, R(2.5, p, 5)),
    rect(5.5, 6, 5, 4, R(1, p, 2)),
    path('M13 6.5h4.5a1.5 1.5 0 0 1 1.5 1.5v2.5'),
    path('M19 13.5C20.2 15 21 16.1 21 17.1A2 2 0 0 1 17 17.1C17 16.1 17.8 15 19 13.5Z'),
    path('M5.5 17L10.5 17'),
  ],
  'peristaltic-pump': (p) => [
    round(12, 10, 7, p),
    round(12, 6.5, 1.5, p),
    round(9, 12, 1.5, p),
    round(15, 12, 1.5, p),
    path('M8 15.83L8 21.5'),
    path('M16 15.83L16 21.5'),
  ],
  'syringe-pump': (p) => [
    rect(3, 13, 18, 8, R(2, p, 4)),
    rect(6, 15.5, 6, 3, R(0.5, p, 1.5)),
    round(17, 17, 1.5, p),
    rect(9, 4, 9, 5.5, R(1, p, 2.75)),
    path('M18 6.75L21.5 6.75'),
    path('M4 6.75L9 6.75'),
    path('M4 4L4 9.5'),
    path('M11 9.5V13 M16 9.5V13'),
  ],
  'filter-unit': (p) => [
    path('M5 3L17 3L16 11L6 11Z'),
    rect(4.5, 11, 13, 2.5, R(0.5, p, 1.25)),
    path(
      'M7.5 13.5L7.5 14C5.5 14.3 4.5 15.3 4.5 17L4.5 20A1.5 1.5 0 0 0 6 21.5L16 21.5A1.5 1.5 0 0 0 17.5 20L17.5 17C17.5 15.3 16.5 14.3 14.5 14L14.5 13.5',
    ),
    path('M17.5 12.2L20 12.2'),
    path('M5.45 6.5L16.55 6.5'),
  ],
  viscometer: (p) => [
    rect(4.5, 3, 12, 6, R(2, p, 3)),
    pline(
      [
        [16.5, 6],
        [19.5, 6],
        [19.5, 21],
      ],
      [0, 1.5, 0],
      p,
    ),
    path('M4 21L19.5 21'),
    path('M10.5 9L10.5 15.5'),
    path('M8.5 15.5L12.5 15.5'),
    path('M6 12v5a1.5 1.5 0 0 0 1.5 1.5h6A1.5 1.5 0 0 0 15 17v-5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'muffle-furnace': P(5, ['heat'], pop(2, [12, 15.4], 0.15)),
  'drying-oven': P(7, ['heat'], ...stagger([5, 6], { x: 0, y: -1 })),
  'ultrapure-water-unit': P(5, ['drip'], press(3, [19, 13.5], 1.2)),
  'peristaltic-pump': P(
    6,
    ['pump'],
    on([1, 2, 3], [12, 10], pulse(1, { t: 0, w: 0.7, r: 120 })),
    on(0, [12, 10], pulse(1, { t: 0.2, w: 0.6, s: 0.04 })),
  ),
  'syringe-pump': P(8, ['dose'], press([5, 6], [6.5, 6.75], -1.5)),
  'filter-unit': P(5, ['drip'], press(4, [11, 6.5], -1.5)),
  viscometer: P(6, ['spin'], rattle([3, 4], [10.5, 12.25], 1)),
}
