// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'eyeglass-frame': 'shopping',
  'aviator-sunglasses': 'shopping',
  'cat-eye-glasses': 'shopping',
  'safety-spectacles': 'shopping',
  'swim-contact-lens': 'shopping',
  'frame-display-stand': 'shopping',
  'optical-screwdriver': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'eyeglass-frame': (p) => [
    rect(2.5, 10, 8, 7, R(2.5, p, 3.5)),
    rect(13.5, 10, 8, 7, R(2.5, p, 3.5)),
    path('M10.5 12C11.3 11.2 12.7 11.2 13.5 12'),
    path('M2.5 12L2.5 9C2.5 8 3.3 7 4.5 7M21.5 12L21.5 9C21.5 8 20.7 7 19.5 7'),
  ],
  'aviator-sunglasses': () => [
    path('M3 7.5L10.5 7.5C11.3 11 10.5 16.5 6.5 16.5S2 12 3 7.5Z'),
    path('M21 7.5L13.5 7.5C12.7 11 13.5 16.5 17.5 16.5S22 12 21 7.5Z'),
    path('M10.5 7.5L13.5 7.5'),
    path('M10.8 10.5C11.5 9.7 12.5 9.7 13.2 10.5'),
  ],
  'cat-eye-glasses': () => [
    path('M2.5 7C5.5 8.5 10.5 8 11 11S10 17 7 17C3.5 17 3.5 12 2.5 7Z'),
    path('M21.5 7C18.5 8.5 13.5 8 13 11S14 17 17 17C20.5 17 20.5 12 21.5 7Z'),
    path('M11 11C11.5 10 12.5 10 13 11'),
  ],
  'safety-spectacles': () => [
    path('M4.5 8C9.5 6.5 14.5 6.5 19.5 8C20 13 18 17 15.5 17C13.5 17 13.5 14 12 14S10.5 17 8.5 17C6 17 4 13 4.5 8Z'),
    path('M4.5 8L2.5 8L2.5 13M19.5 8L21.5 8L21.5 13'),
    path('M7 10.5C9 10 10 10 11 10.1'),
  ],
  'swim-contact-lens': () => [
    path('M5 5c0 5 3 8 7 8s7-3 7-8'),
    path('M5 5C5 3.6 8.1 2.5 12 2.5S19 3.6 19 5S15.9 7.5 12 7.5S5 6.4 5 5Z'),
    path('M2.5 17C5.5 15 7 19 10 17S14.5 19 17.5 17S20.5 17 21.5 17'),
    path('M2.5 21C5.5 19 7 23 10 21S14.5 23 17.5 21S20.5 21 21.5 21'),
  ],
  'frame-display-stand': (p) => [
    path('M12 2.5L12 21.5'),
    path('M7 21.5L17 21.5'),
    round(6, 7, 3, p),
    round(18, 7, 3, p),
    path('M9 7h6'),
    round(6, 15, 3, p),
    round(18, 15, 3, p),
    path('M9 15h6'),
  ],
  'optical-screwdriver': (p) => [
    path('M3 21L9.25 14.75'),
    poly(
      [
        [8, 13.5],
        [10.5, 16],
        [17, 9.5],
        [14.5, 7],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    poly(
      [
        [13, 5.5],
        [15, 3.5],
        [20.5, 9],
        [18.5, 11],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path('M11 13L13.5 10.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'eyeglass-frame': P(4, ['lift'], lift(ALL, [12, 12], 1)),
  'aviator-sunglasses': P(4, ['swing'], swing(ALL, [12, 12], 6)),
  'cat-eye-glasses': P(3, ['swing'], swing(ALL, [12, 12], 6)),
  'safety-spectacles': P(3, ['lift'], lift(ALL, [12, 11.94], 1)),
  'swim-contact-lens': P(4, ['rattle'], rattle([2, 3], [12, 18.84], 1)),
  'frame-display-stand': P(8, ['lift'], lift(ALL, [12, 12], 0.8)),
  'optical-screwdriver': P(4, ['swing'], swing(ALL, [11.58, 12.42], 8)),
}
