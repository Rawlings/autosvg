// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'beard-oil': 'beauty',
  'mustache-wax': 'beauty',
  'shaving-bowl': 'beauty',
  'shaving-soap': 'beauty',
  'lather-brush-stand': 'beauty',
  'safety-razor-blade': 'beauty',
  'electric-shaver': 'beauty',
  'foil-shaver': 'beauty',
  'sharpening-hone': 'beauty',
}

export const recipes: Record<string, Recipe> = {
  'beard-oil': (p) => [
    path('M10 6.5L10 5C10 2 14 2 14 5L14 6.5'),
    rect(8.5, 6.5, 7, 2.5, R(0.75, p, 1.25)),
    path(
      'M9.5 9C7.5 10 6 11 6 13L6 19.5C6 20.7 6.8 21.5 8 21.5L16 21.5C17.2 21.5 18 20.7 18 19.5L18 13C18 11 16.5 10 14.5 9',
    ),
    path('M12 15C13.5 13.5 15 15.5 15.5 15C15 17 13 17 12 15.5C11 17 9 17 8.5 15C9 15.5 10.5 13.5 12 15Z'),
  ],
  'mustache-wax': () => [
    path('M3 8c0-2 4-3.5 9-3.5s9 1.5 9 3.5s-4 3.5-9 3.5S3 10 3 8z'),
    path('M3 8v8c0 2 4 3.5 9 3.5s9-1.5 9-3.5V8'),
    path('M12 15c1.5-2 4-.5 5-1.5c0 2.5-3 3.5-5 1.5c-2 2-5 1-5-1.5c1 1 3.5-.5 5 1.5z'),
  ],
  'shaving-bowl': () => [
    path('M3 11.5L21 11.5C21 17 17 20.5 12 20.5S3 17 3 11.5Z'),
    path('M5 11.5C3.5 8.5 6.5 6.5 8.5 8C8.5 4.5 13.5 4.5 14 8C14.8 8 15 8.5 15.5 9.33'),
    path('M14.5 11.5C14.5 10.5 15.5 9.5 16 8.5C14.5 5.5 16 2.5 18.5 2.5S22.5 5.5 21 8.5C21 9.5 21 10.5 21 11.5'),
  ],
  'shaving-soap': (p) => [
    path('M3 14C3 12 7 10.5 12 10.5S21 12 21 14S17 17.5 12 17.5S3 16 3 14Z'),
    path('M3 14L3 17.5C3 19.5 7 21 12 21S21 19.5 21 17.5L21 14'),
    round(8, 6, 2.5, p),
    round(14.5, 4.5, 1.5, p),
    round(16.5, 8, 1, p),
  ],
  'lather-brush-stand': (p) => [
    path('M4.5 21.5L20 21.5M18.5 21.5L18.5 10L13.5 10'),
    path('M8 9C6 6.5 7 2.5 10.5 2.5S15 6.5 13 9Z'),
    rect(7.5, 9, 6, 2, R(0.75, p, 1)),
    path('M8.5 11L5 17.5C8 19.5 13 19.5 16 17.5L12.5 11'),
  ],
  'safety-razor-blade': (p) => [
    poly(
      [
        [2.5, 9],
        [4.5, 9],
        [4.5, 6.5],
        [19.5, 6.5],
        [19.5, 9],
        [21.5, 9],
        [21.5, 15],
        [19.5, 15],
        [19.5, 17.5],
        [4.5, 17.5],
        [4.5, 15],
        [2.5, 15],
      ],
      [0.75, 0.75, 0.75, 0.75, 0.75, 0.75, 0.75, 0.75, 0.75, 0.75, 0.75, 0.75],
      p,
    ),
    round(8, 12, 1.5, p),
    round(16, 12, 1.5, p),
    path('M9.5 12L14.5 12'),
  ],
  'electric-shaver': (p) => [
    path('M3.5 7C3.5 4 5.5 2.5 8 2.5L16 2.5C18.5 2.5 20.5 4 20.5 7C20.5 11 16.5 14.5 12 14.5S3.5 11 3.5 7Z'),
    round(8, 6.5, 2, p),
    round(16, 6.5, 2, p),
    round(12, 10.5, 2, p),
    path('M9 14v5c0 3 6 3 6 0v-5'),
  ],
  'foil-shaver': (p) => [
    path('M5.5 9.5L5.5 7C5.5 4 8.5 2.5 12 2.5S18.5 4 18.5 7L18.5 9.5Z'),
    path('M8.5 6L15.5 6'),
    path('M9 9.5L9 12.36M15 9.5L15 12.36'),
    rect(8, 12, 8, 9.5, R(2.5, p, 4)),
    path('M12 15L12 17.5'),
  ],
  'sharpening-hone': () => [
    path('M2.5 15.5L14.5 10.5L21.5 13.5L21.5 16.5L9.5 21.5L2.5 18.5Z'),
    path('M2.5 15.5L9.5 18.5L21.5 13.5M9.5 18.5L9.5 21.5'),
    path('M6.5 8L13.5 3C15 2 16.5 3 17 4.5L10 9.5Z'),
    path('M6.5 8L3.5 10'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'beard-oil': P(4, ['press'], press(0, [12, 4.63], 0.8)),
  'mustache-wax': P(3, ['press'], press(ALL, [12, 12], 0.8)),
  'shaving-bowl': P(3, ['rattle'], rattle(2, [18.05, 7], 0.8)),
  'shaving-soap': P(5, ['lift'], lift([2, 3, 4], [11.5, 6], 1)),
  'lather-brush-stand': P(4, ['swing'], swing([1, 2, 3], [10.5, 10], 6)),
  'safety-razor-blade': P(4, ['swing'], swing(ALL, [12, 12], 8)),
  'electric-shaver': P(5, ['rattle'], rattle(ALL, [12, 11.88], 0.8)),
  'foil-shaver': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'sharpening-hone': P(4, ['swing'], swing([2, 3], [6.5, 8], -8)),
}
