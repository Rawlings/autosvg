// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'king-bed': 'home',
  'twin-beds': 'home',
  pillow: 'home',
  'folded-towel': 'home',
  'towel-rail': 'home',
  'slipper-pair': 'home',
  'robe-hook': 'home',
  'luggage-rack': 'home',
}

export const recipes: Record<string, Recipe> = {
  'king-bed': (p) => [
    path('M4 12L4 5.5C4 4.7 4.7 4 5.5 4L18.5 4C19.3 4 20 4.7 20 5.5L20 12'),
    rect(2.5, 12, 19, 6, R(1.5, p, 3)),
    rect(6.5, 8.5, 4.5, 3.5, R(1.2, p, 1.75)),
    rect(13, 8.5, 4.5, 3.5, R(1.2, p, 1.75)),
    path('M4 18L4 20.5'),
    path('M20 18L20 20.5'),
  ],
  'twin-beds': (p) => [
    rect(2.5, 3, 8, 18, R(2, p, 4)),
    rect(4.5, 5.5, 4, 3, R(1, p, 1.5)),
    path('M2.5 11.5L10.5 11.5'),
    rect(13.5, 3, 8, 18, R(2, p, 4)),
    rect(15.5, 5.5, 4, 3, R(1, p, 1.5)),
    path('M13.5 11.5L21.5 11.5'),
  ],
  pillow: () => [
    path('M3.5 6C7 7.5 17 7.5 20.5 6C19 9.5 19 14.5 20.5 18C17 16.5 7 16.5 3.5 18C5 14.5 5 9.5 3.5 6Z'),
    path('M7.5 10L7.5 14'),
  ],
  'folded-towel': () => [
    path('M19.5 5L7.5 5C3 5 3 12 7.5 12L19.5 12Z'),
    path('M19.5 12L7.5 12C3 12 3 19 7.5 19L19.5 19L19.5 12Z'),
    path('M7.5 8.5L19.5 8.5'),
    path('M7.5 15.5L19.5 15.5'),
  ],
  'towel-rail': () => [
    path('M2.5 6L21.5 6'),
    path('M6.5 6L6.5 19C6.5 19.8 7.2 20.5 8 20.5L16 20.5C16.8 20.5 17.5 19.8 17.5 19L17.5 6'),
    path('M6.5 16.5L17.5 16.5'),
    path('M2.5 4L2.5 8'),
    path('M21.5 4L21.5 8'),
  ],
  'slipper-pair': () => [
    path('M7 3C9.5 3 11 5 11 8L11 16C11 19 9.5 21 7 21S3 19 3 16L3 8C3 5 4.5 3 7 3Z'),
    path('M3 13C3 7 11 7 11 13C8.5 11.5 5.5 11.5 3 13Z'),
    path('M17 3C19.5 3 21 5 21 8L21 16C21 19 19.5 21 17 21S13 19 13 16L13 8C13 5 14.5 3 17 3Z'),
    path('M13 13C13 7 21 7 21 13C18.5 11.5 15.5 11.5 13 13Z'),
  ],
  'robe-hook': (p) => [
    rect(6, 3, 6, 9, R(3, p, 3)),
    path('M9 9L9 15.5C9 18.5 11 20 13.5 20S18 18.5 18 15.5'),
    round(9, 6.5, 1, p),
  ],
  'luggage-rack': (p) => [
    rect(5, 6, 14, 7.5, R(2, p, 3.75)),
    path('M9 6L9 4.5C9 3.9 9.4 3.5 10 3.5L14 3.5C14.6 3.5 15 3.9 15 4.5L15 6'),
    path('M2.5 13.5L21.5 13.5'),
    path('M5.5 13.5L18.5 21'),
    path('M18.5 13.5L5.5 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'king-bed': P(6, ['pop'], pop([2, 3], [12, 12], 0.1)),
  'twin-beds': P(6, ['pop'], pop([1, 4], [12, 7], 0.15)),
  pillow: P(2, ['pop'], pop(ALL, [12, 12], 0.1)),
  'folded-towel': P(4, ['lift'], lift([0, 2], [11.81, 8.5], 1)),
  'towel-rail': P(5, ['swing'], swing([1, 2], [12, 6], 4)),
  'slipper-pair': P(4, ['lift'], lift([0, 1], [7, 12], 1), lift([2, 3], [17, 12], -1)),
  'robe-hook': P(3, ['rattle'], rattle(1, [13.5, 9], 0.8)),
  'luggage-rack': P(5, ['lift'], lift([0, 1], [12, 13.5], 1)),
}
