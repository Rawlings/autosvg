// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, press, pulse, rattle, stagger, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'slide-whistle': 'instruments',
  kazoo: 'instruments',
  'jaw-harp': 'instruments',
  'snare-drum': 'instruments',
  'bass-drum': 'instruments',
  'floor-tom': 'instruments',
}

export const recipes: Record<string, Recipe> = {
  'slide-whistle': (p) => [
    path('M2.5 9L15 9L15 15L5 15L2.5 12Z'),
    path('M15 12L17.5 12'),
    round(19.5, 12, 2, p),
    path('M6.5 9L8.5 12L10.5 9'),
  ],
  kazoo: () => [
    path(
      'M2.5 13.5C2.5 11 4 10 6 10L19.5 12C20.7 12.2 21.5 12.8 21.5 13.5S20.7 14.8 19.5 15L6 17C4 17 2.5 16 2.5 13.5Z',
    ),
    path('M9 10.5L9 9C9 8.2 10.5 7.5 12 7.5S15 8.2 15 9L15 11.3'),
    path('M6 10L6 17'),
  ],
  'jaw-harp': () => [
    path('M21.21 9.5L12 9.5C11 7 9 5.5 7 5.5C4 5.5 2.5 8.5 2.5 12S4 18.5 7 18.5C9 18.5 11 17 12 14.5L21.5 14.5'),
    path('M6 12L19 12C20.5 12 21.5 10.5 21.5 6'),
  ],
  'snare-drum': (p) => [
    rect(3.5, 4.5, 17, 3, R(1.5, p, 1.5)),
    path('M4.5 7.5L4.5 13.5C4.5 14.5 5.5 15 6.5 15L17.5 15C18.5 15 19.5 14.5 19.5 13.5L19.5 7.5'),
    path('M8 7.5L8 15'),
    path('M16 7.5L16 15'),
    path('M8 20L12 15L16 20'),
  ],
  'bass-drum': (p) => [
    round(12, 11.5, 9, p),
    round(12, 11.5, 2.5, p),
    path('M12 14L12 20.5'),
    path('M6.14 18.33L3.5 21.5'),
    path('M17.86 18.33L20.5 21.5'),
  ],
  'floor-tom': (p) => [
    rect(4.5, 3.5, 15, 3, R(1, p, 1.5)),
    rect(5.5, 6.5, 13, 9.5, R(1, p, 4.75)),
    path('M5.5 12.5L3.5 21'),
    path('M18.5 12.5L20.5 21'),
    path('M12 16L12 21'),
    path('M9.5 9.5L9.5 13M14.5 9.5L14.5 13'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'slide-whistle': P(4, ['press'], press([1, 2], [18.25, 12], 1.5)),
  kazoo: P(3, ['rattle'], rattle(ALL, [12, 12.25], 0.8)),
  'jaw-harp': P(2, ['swing'], swing(1, [6, 12], -4), on(0, [12, 12], pulse(1, { t: 0.2, w: 0.8, x: 0.6 }))),
  'snare-drum': P(
    5,
    ['bounce'],
    ...stagger([0], { x: 0, y: 1 }),
    on([1, 2, 3], [12, 15], pulse(1, { t: 0.3, w: 0.7, s: -0.04 })),
  ),
  'bass-drum': P(5, ['boil'], pop(0, [12, 11.5], 0.08), on(1, [12, 11.5], pulse(1, { t: 0.2, w: 0.6, s: 0.2 }))),
  'floor-tom': P(
    6,
    ['bounce'],
    ...stagger([0], { x: 0, y: 1 }),
    on(5, [12, 11.25], pulse(1, { t: 0.3, w: 0.7, s: 0.1 })),
  ),
}
