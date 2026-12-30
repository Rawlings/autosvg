// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'frame-warmer': 'shopping',
  pupillometer: 'shopping',
  'lens-spray': 'shopping',
  'sunglasses-case': 'shopping',
  'glasses-chain': 'shopping',
  'clip-on-shades': 'shopping',
  'try-on-mirror': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'frame-warmer': (p) => [
    round(8, 6.5, 3, p),
    round(16, 6.5, 3, p),
    path('M11 6.5C11.5 5.5 12.5 5.5 13 6.5'),
    path('M7 17C6 15.5 8 14.5 7 12.5M12 17C11 15.5 13 14.5 12 12.5M17 17C16 15.5 18 14.5 17 12.5'),
    rect(3, 17, 18, 4.5, R(1.5, p, 2.25)),
  ],
  pupillometer: (p) => [
    path('M2.5 9C5 5 8.5 3 12 3S19 5 21.5 9C19 13 15.5 15 12 15S5 13 2.5 9Z'),
    round(12, 9, 2.5, p),
    path('M6 19.5L18 19.5'),
    path('M6 17.5L6 21.5'),
    path('M18 17.5L18 21.5'),
  ],
  'lens-spray': (p) => [
    rect(4.5, 10, 9, 11.5, R(2.5, p, 4.5)),
    path('M6.5 10L6.5 7.5L11.5 7.5L11.5 10'),
    path('M6.5 7.5L6.5 4L12.5 4L13.5 6.5'),
    path('M16 4L18.5 2.5'),
    path('M16 6.5L19.5 6.5'),
    path('M16 9L18.5 10.5'),
    round(9, 15.5, 2, p),
  ],
  'sunglasses-case': () => [
    path(
      'M3 9C3 7 4.5 5.5 6.5 5.5L17.5 5.5C19.5 5.5 21 7 21 9L21 15C21 17 19.5 18.5 17.5 18.5L6.5 18.5C4.5 18.5 3 17 3 15Z',
    ),
    path('M3 9.5L21 9.5'),
    path('M6 12.5L10.5 12.5C10.8 14.5 10 16 8.3 16S5.7 14.5 6 12.5Z'),
    path('M18 12.5L13.5 12.5C13.2 14.5 14 16 15.7 16S18.3 14.5 18 12.5Z'),
    path('M10.5 13L13.5 13'),
  ],
  'glasses-chain': (p) => [
    round(7.5, 7, 3.5, p),
    round(16.5, 7, 3.5, p),
    path('M11 7C11.5 6 12.5 6 13 7'),
    path('M4 7C1.5 14 6 21 12 21S22.5 14 20 7'),
  ],
  'clip-on-shades': () => [
    path('M2.5 10L10.5 10L10.5 13C10.5 16 9 17.5 6.5 17.5S2.5 16 2.5 13Z'),
    path('M21.5 10L13.5 10L13.5 13C13.5 16 15 17.5 17.5 17.5S21.5 16 21.5 13Z'),
    path('M10.5 11.5L13.5 11.5'),
    path('M9.5 10L9.5 7C9.5 5 14.5 5 14.5 7L14.5 10'),
    path('M5 13.5L7 12M16 13.5L18 12'),
  ],
  'try-on-mirror': (p) => [
    round(12, 10.5, 8, p),
    round(9, 10.5, 2.5, p),
    round(15, 10.5, 2.5, p),
    path('M11.5 10.5C11.7 10 12.3 10 12.5 10.5'),
    path('M12 18.5L12 21.5M7 21.5L17 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'frame-warmer': P(5, ['lift'], lift(3, [12, 14.75], 1)),
  pupillometer: P(5, ['pop'], pop(1, [12, 9], 0.2)),
  'lens-spray': P(7, ['press'], flicker([3, 4, 5], [16, 6.5])),
  'sunglasses-case': P(5, ['lift'], lift(ALL, [12, 12], 1)),
  'glasses-chain': P(4, ['swing'], swing(3, [12, 7], 8)),
  'clip-on-shades': P(5, ['lift'], lift(ALL, [12, 11.5], 1)),
  'try-on-mirror': P(5, ['swing'], swing(ALL, [12, 21.5], 4)),
}
