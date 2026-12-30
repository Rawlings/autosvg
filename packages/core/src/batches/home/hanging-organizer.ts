// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hanging-organizer': 'home',
  'cedar-block': 'home',
  'lavender-sachet': 'home',
  'vacuum-storage-bag': 'home',
  'drawer-divider': 'home',
  'closet-rod': 'home',
  'closet-system': 'home',
  'over-door-hook': 'home',
}

export const recipes: Record<string, Recipe> = {
  'hanging-organizer': (p) => [
    path('M12 6.61L12 5.5C12 4.5 14 4.5 14 3.5C14 2 10 2 10 4'),
    pline(
      [
        [6.44, 9.94],
        [12, 6.5],
        [17.56, 9.94],
      ],
      [0, 1, 0],
      p,
    ),
    rect(6, 9.5, 12, 12, R(1.5, p, 6)),
    path('M6 13.5L18 13.5'),
    path('M6 17.5L18 17.5'),
  ],
  'cedar-block': (p) => [
    path('M3 9l5-4h13l-5 4z'),
    path('M3 9h13v10H3z'),
    path('M16 19l5-4V5'),
    poly(
      [
        [9.5, 11],
        [12.5, 15],
        [6.5, 15],
      ],
      [1, 1, 1],
      p,
    ),
    path('M9.5 15L9.5 17'),
  ],
  'lavender-sachet': () => [
    path('M9 9C5.5 11.5 3.5 21 12 21S18.5 11.5 15 9'),
    path('M9 9L6.5 3.5Q12 5.5 17.5 3.5L15 9Z'),
    path('M12 12.5L12 18'),
    path('M9.5 13.5Q10 15.5 12 15.5Q14 15.5 14.5 13.5'),
  ],
  'vacuum-storage-bag': (p) => [
    rect(4, 3, 16, 18, R(2, p, 8)),
    path('M4 7L20 7'),
    round(12, 14, 2.5, p),
    pline(
      [
        [6.5, 11.5],
        [8, 14],
        [6.5, 16.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [17.5, 11.5],
        [16, 14],
        [17.5, 16.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'drawer-divider': (p) => [
    poly(
      [
        [5, 4],
        [19, 4],
        [21, 14],
        [3, 14],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9.8 4L9 14'),
    path('M14.2 4L15 14'),
    rect(3, 14, 18, 6, R(1.5, p, 3)),
    path('M10 17L14 17'),
  ],
  'closet-rod': (p) => [
    path('M3 6L3 10'),
    path('M21 6L21 10'),
    path('M3 8L21 8'),
    path('M12 11.78L12 8C12 6 9 6 9 8'),
    poly(
      [
        [12, 11.5],
        [19.5, 17.5],
        [19.5, 18.5],
        [4.5, 18.5],
        [4.5, 17.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
  ],
  'closet-system': (p) => [
    rect(3, 3, 18, 18, R(2, p, 9)),
    path('M13 3L13 21'),
    path('M3 7.5L13 7.5'),
    path('M8 7.5L8 9.5L5 12.5L11 12.5L8 9.5'),
    path('M13 9L21 9'),
    path('M13 15L21 15'),
  ],
  'over-door-hook': (p) => [
    rect(4, 3, 16, 18, R(1.5, p, 8)),
    path('M8 3L8 10C8 12.5 11.5 12.5 11.5 10'),
    path('M14 3L14 10C14 12.5 17.5 12.5 17.5 10'),
    dot(16, 16),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hanging-organizer': P(5, ['swing'], swing(ALL, [12, 2.43], 5)),
  'cedar-block': P(5, ['pop'], pop(ALL, [12, 12], 0.1)),
  'lavender-sachet': P(4, ['swing'], swing(ALL, [12, 21], 6)),
  'vacuum-storage-bag': P(5, ['press'], press(ALL, [12, 12], 0.9)),
  'drawer-divider': P(5, ['lift'], lift(ALL, [12, 20], 1)),
  'closet-rod': P(5, ['swing'], swing([3, 4], [12, 8], 7)),
  'closet-system': P(6, ['pop'], pop(ALL, [12, 12], 0.08)),
  'over-door-hook': P(4, ['swing'], swing([1, 2], [12, 3], 4)),
}
