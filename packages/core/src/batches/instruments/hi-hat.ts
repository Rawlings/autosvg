// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, press, pulse, stagger, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hi-hat': 'instruments',
  'drum-kit': 'instruments',
  timpani: 'instruments',
  conga: 'instruments',
  djembe: 'instruments',
  'talking-drum': 'instruments',
  tabla: 'instruments',
  dhol: 'instruments',
  'taiko-drum': 'instruments',
}

export const recipes: Record<string, Recipe> = {
  'hi-hat': () => [
    path('M3.5 7.5C6 4 18 4 20.5 7.5Z'),
    path('M3.5 10.5C6 14 18 14 20.5 10.5Z'),
    path('M12 2.5L12 4.88'),
    path('M12 13.13L12 18'),
    path('M7.5 21.5L12 18L16.5 21.5'),
  ],
  'drum-kit': (p) => [
    round(12, 15.5, 5.5, p),
    rect(6.5, 6.5, 4.5, 3.5, R(1, p, 1.75)),
    rect(13, 6.5, 4.5, 3.5, R(1, p, 1.75)),
    path('M2.5 5.5L7 3.5M4.5 4.61L4.5 21.5'),
    path('M17 3.5L21.5 5.5M19.5 4.61L19.5 21.5'),
  ],
  timpani: () => [
    path('M3.5 9.5C3.5 7.5 20.5 7.5 20.5 9.5S3.5 11.5 3.5 9.5Z'),
    path('M3.5 9.5C3.5 15.5 7 18.5 12 18.5S20.5 15.5 20.5 9.5'),
    path('M6.92 17.11L5.5 21.5'),
    path('M17.08 17.11L18.5 21.5'),
    path('M5.5 2.5L9.5 6M18.5 2.5L14.5 6'),
  ],
  conga: () => [
    path('M3.5 3L10 3C11.5 7 11.5 13 9 21.5L4.5 21.5C2 13 2 7 3.5 3Z'),
    path('M14.5 7.5L20 7.5C21.5 10.5 21.5 15.5 19.2 21.5L14.5 21.5C12.3 15.5 12.3 10.5 14.5 7.5Z'),
    path('M2.66 6.5L10.84 6.5'),
    path('M13.07 11L21 11'),
  ],
  djembe: () => [
    path(
      'M4.5 5.5C4.5 1.5 19.5 1.5 19.5 5.5C19.5 9.5 16.5 12.5 14.5 14L16 21.5L8 21.5L9.5 14C7.5 12.5 4.5 9.5 4.5 5.5Z',
    ),
    path('M4.5 5.5C4.5 9.5 19.5 9.5 19.5 5.5'),
    path('M7.06 7.82L9.5 13.5L12 8.5L14.5 13.5L16.94 7.82'),
  ],
  'talking-drum': () => [
    path('M6 3h12c.5 1 .5 2 0 3H6c-.5-1-.5-2 0-3z'),
    path('M6 18h12c.5 1 .5 2 0 3H6c-.5-1-.5-2 0-3z'),
    path('M7 6c3 4 3 8 0 12'),
    path('M17 6c-3 4-3 8 0 12'),
    path('M10 6L14 18'),
    path('M14 6L10 18'),
  ],
  tabla: () => [
    path('M3 6C3 3.5 10.5 3.5 10.5 6L10.5 17C10.5 19.5 3 19.5 3 17Z'),
    path('M3 6C3 8.5 10.5 8.5 10.5 6'),
    path('M13.5 10.5C13.5 8.5 21 8.5 21 10.5C21 13.5 20.5 17.5 19.5 20L15 20C14 17.5 13.5 13.5 13.5 10.5Z'),
    path('M13.5 10.5C13.5 12.5 21 12.5 21 10.5'),
  ],
  dhol: () => [
    path('M7 8C9 8 10.5 10.5 10.5 13.5S9 19 7 19S3.5 16.5 3.5 13.5S5 8 7 8Z'),
    path('M7 8C9.5 8 9.5 7 12 7S14.5 8 17 8C19 8 20.5 10.5 20.5 13.5S19 19 17 19C14.5 19 14.5 20 12 20S9.5 19 7 19'),
    path('M10.2 11L17.2 8L15.7 19.5L9.98 16.41'),
    path('M3 4.5L8 5.5M21 4.5L16 5.5'),
  ],
  'taiko-drum': () => [
    path('M6 3.5L18 3.5C22 6.5 22 14 18 17L6 17C2 14 2 6.5 6 3.5Z'),
    path('M6.5 6.5L6.51 6.5ZM10.2 6.5L10.21 6.5ZM13.8 6.5L13.81 6.5ZM17.5 6.5L17.51 6.5Z'),
    path('M6.5 14L6.51 14ZM10.2 14L10.21 14ZM13.8 14L13.81 14ZM17.5 14L17.51 14Z'),
    path('M7 17L4.5 21.5'),
    path('M17 17L19.5 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hi-hat': P(5, ['press'], press([0, 2], [12, 5], 1.2)),
  'drum-kit': P(5, ['bounce'], ...stagger([3, 4], { x: 0, y: 1 }), pop(0, [12, 15.5], 0.08)),
  timpani: P(5, ['bounce'], ...stagger([4], { x: 0, y: 1 }), on(0, [12, 9.5], pulse(1, { t: 0.3, w: 0.7, s: 0.05 }))),
  conga: P(4, ['bounce'], ...stagger([0, 2], { x: 0, y: 1 })),
  djembe: P(3, ['bounce'], swing(ALL, [12, 21.5], 6)),
  'talking-drum': P(6, ['press'], press(0, [12, 4.5], 1), press(1, [12, 19.5], -1)),
  tabla: P(4, ['bounce'], ...stagger([0, 1], { x: 0, y: 1 })),
  dhol: P(4, ['bounce'], swing(ALL, [12, 12.25], 8)),
  'taiko-drum': P(5, ['boil'], pop([0, 1, 2], [12, 10.25], 0.08)),
}
