// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'turkey-roast': 'food',
  'sausage-coil': 'food',
  'salami-slice': 'food',
  'bacon-rasher': 'food',
  'pork-belly': 'food',
  'crown-roast': 'food',
  'meat-skewer': 'food',
  'jerky-strip': 'food',
}

export const recipes: Record<string, Recipe> = {
  'turkey-roast': () => [
    path('M5 17C5 11 8 8.5 12 8.5S19 11 19 17Z'),
    path('M6.49 11.15L4.5 7.5C2.5 7.5 2.5 5 4.5 5C5 3 7.5 3.5 6.5 6L9.3 8.95'),
    path('M17.51 11.15L19.5 7.5C21.5 7.5 21.5 5 19.5 5C19 3 16.5 3.5 17.5 6L14.7 8.95'),
    path('M2.5 17L21.5 17'),
    path('M5.5 17C6.5 19 8 20 9.5 20L14.5 20C16 20 17.5 19 18.5 17'),
  ],
  'sausage-coil': () => [
    path(
      'M12.5 11C12.5 9.5 15 9.5 15 11.5C15 14.5 9.5 14.5 9.5 10.5C9.5 5.5 18 5.5 18 11.5C18 18 6.5 18 6.5 10.5C6.5 1 21.5 1.5 21.5 11.5C21.5 17 17.5 20 12.5 20',
    ),
    path('M3 10.5L6.5 10.5'),
    path('M18 11.5L21.5 11.5'),
  ],
  'salami-slice': (p) => [
    round(12, 12, 9, p),
    round(8.5, 9, 1.5, p),
    round(15, 8.5, 1, p),
    round(15.5, 15, 2, p),
    round(9, 15.5, 1, p),
    dot(12, 12),
  ],
  'bacon-rasher': () => [
    path('M3 7.5C6 4.5 9 10 12 8S18 3.5 21 6.5L21 17C18 14 15 16.5 12 18.5S6 15 3 18Z'),
    path('M3 12.5C6 9.5 9 15 12 13S18 8.5 21 11.5'),
  ],
  'pork-belly': (p) => [
    poly(
      [
        [3, 9],
        [7, 4.5],
        [21, 4.5],
        [17, 9],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(3, 9, 14, 11, R(1, p, 5.5)),
    poly(
      [
        [17, 9],
        [21, 4.5],
        [21, 15],
        [17, 20],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M3 13C5.5 11 7.5 14.5 10 13S14.5 11.5 17 13'),
    path('M3 16.5C5.5 14.5 7.5 18 10 16.5S14.5 15 17 16.5'),
  ],
  'crown-roast': (p) => [
    path('M4 14C4 16.5 7.5 18 12 18S20 16.5 20 14L20 17.5C20 20 16.5 21.5 12 21.5S4 20 4 17.5Z'),
    path('M5 13L4.5 7.5M9.5 14.5L9 6M14.5 14.5L15 6M19 13L19.5 7.5'),
    round(4.5, 6, 1.5, p),
    round(9, 4.5, 1.5, p),
    round(15, 4.5, 1.5, p),
    round(19.5, 6, 1.5, p),
  ],
  'meat-skewer': (p) => [
    path('M2.5 21.5L5.88 18.12'),
    poly(
      [
        [8, 11.76],
        [12.24, 16],
        [8, 20.24],
        [3.76, 16],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [12.5, 7.26],
        [16.74, 11.5],
        [12.5, 15.74],
        [8.26, 11.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [17, 2.76],
        [21.24, 7],
        [17, 11.24],
        [12.76, 7],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M18 6L21.5 2.5'),
  ],
  'jerky-strip': () => [
    path(
      'M3.5 17C5 14 4.5 12 7.5 10.5S11 8 13 6.5S17 3 18.5 4S19.5 6.5 21 8C20 10 17.5 10.5 16.5 13S14 16 11.5 17S8.5 20.5 6.5 20.5C5 20 5 18 3.5 17Z',
    ),
    path('M7.5 14.5C9.5 14.5 10 15.5 12 14.5M11 11C13 11 13.5 12 15.5 11M15 7.5C16 7.5 16.5 8 17.5 8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'turkey-roast': P(5, ['boil'], rattle(ALL, [12, 20], 0.8)),
  'sausage-coil': P(3, ['swing'], swing(ALL, [12.25, 11.84], 12)),
  'salami-slice': P(6, ['pop'], pop(ALL, [12, 12], 0.08)),
  'bacon-rasher': P(2, ['swing'], swing(ALL, [12, 12.03], 7)),
  'pork-belly': P(5, ['press'], press(ALL, [12, 20], 0.9)),
  'crown-roast': P(6, ['pop'], pop([2, 3, 4, 5], [12, 7.5], 0.12)),
  'meat-skewer': P(5, ['swing'], swing(ALL, [2.5, 21.5], 6)),
  'jerky-strip': P(2, ['swing'], swing(ALL, [12.25, 12.12], 8)),
}
