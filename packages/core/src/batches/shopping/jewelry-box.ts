// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, ramp, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'jewelry-box': 'shopping',
  'jewelry-stand': 'shopping',
  'necklace-bust': 'shopping',
  'ring-tray': 'shopping',
  'earring-card': 'shopping',
  'velvet-pouch': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'jewelry-box': (p) => [
    path('M3.5 10C3.5 5.5 6.5 3.5 12 3.5S20.5 5.5 20.5 10Z'),
    rect(3.5, 10, 17, 11, R(1.5, p, 5.5)),
    path('M3.5 15.5L20.5 15.5'),
    dot(12, 13),
    dot(12, 18.5),
    path('M10 7.5L12 5.8L14 7.5L12 9Z'),
  ],
  'jewelry-stand': (p) => [
    path('M5 7.5L20 7.5'),
    path('M12 3L12 21'),
    path('M7 21L17 21'),
    path('M5 7.5C5 15 9.5 15 9.5 7.5'),
    path('M17 7.5L17 12'),
    round(17, 14, 2, p),
  ],
  'necklace-bust': () => [
    path('M9 2.5H15V6C15 9 17 10.5 19 11.5C20.8 12.4 21.5 14 21.5 16V17H2.5V16C2.5 14 3.2 12.4 5 11.5C7 10.5 9 9 9 6Z'),
    path('M9 7C9 14 15 14 15 7'),
    dot(12, 14),
    path('M12 17L12 21'),
    path('M8 21L16 21'),
  ],
  'ring-tray': (p) => [
    rect(2.5, 13, 19, 8, R(2, p, 4)),
    path('M5.5 17L18.5 17'),
    round(7.5, 10, 3, p),
    round(16.5, 10, 3, p),
    path('M6 5.5L7.5 3.5L9 5.5L7.5 7Z'),
    path('M15 5.5L16.5 3.5L18 5.5L16.5 7Z'),
  ],
  'earring-card': (p) => [
    rect(4, 2.5, 16, 19, R(2, p, 8)),
    path('M10.5 6L13.5 6'),
    round(8.5, 10.5, 1.5, p),
    round(15.5, 10.5, 1.5, p),
    path('M8.5 11.8C9.3 13.8 10.5 14.8 10.5 16C10.5 18.8 6.5 18.8 6.5 16C6.5 14.8 7.7 13.8 8.5 11.8Z'),
    path('M15.5 11.8C16.3 13.8 17.5 14.8 17.5 16C17.5 18.8 13.5 18.8 13.5 16C13.5 14.8 14.7 13.8 15.5 11.8Z'),
  ],
  'velvet-pouch': (p) => [
    path('M8 9C5.5 11.5 4 14.5 4 17.5C4 20.5 7 21.5 12 21.5S20 20.5 20 17.5C20 14.5 18.5 11.5 16 9Z'),
    path('M8 9L6 3.5C8 5 9.8 2.5 12 3.5C14.2 2.5 16 5 18 3.5L16 9'),
    poly(
      [
        [12, 13],
        [15, 15.5],
        [12, 18.5],
        [9, 15.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'jewelry-box': withStates(
    P(6, ['lift', 'open'], lift([0, 5], [12, 6.75], 0.8), on([0, 5], [3.5, 10], ramp(2, { r: -11 }))),
    ['open'],
  ),
  'jewelry-stand': P(6, ['swing'], swing([4, 5], [17, 7.5], 12)),
  'necklace-bust': P(5, ['swing'], swing([1, 2], [12, 7], 5)),
  'ring-tray': P(6, ['bounce'], lift([2, 3, 4, 5], [12, 8.25], 1)),
  'earring-card': P(6, ['swing'], swing([2, 4], [8.5, 9.2], 10)),
  'velvet-pouch': P(3, ['bounce'], lift(ALL, [12, 21.5], 1)),
}
