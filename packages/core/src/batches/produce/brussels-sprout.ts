// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'brussels-sprout': 'produce',
  kohlrabi: 'produce',
  watercress: 'produce',
  'green-bean': 'produce',
  'fava-bean': 'produce',
  'soybean-pod': 'produce',
  'pea-shoot': 'produce',
  'bean-sprout': 'produce',
  'alfalfa-sprout': 'produce',
}

export const recipes: Record<string, Recipe> = {
  'brussels-sprout': (p) => [
    path('M12 21.5L12 6'),
    round(9, 9.5, 3, p),
    round(15, 12, 3, p),
    round(9, 16, 3, p),
    round(15, 18.5, 3, p),
    path('M12 6C9 6.5 7 5 6.5 2.5C9.5 2.5 12 3.5 12 6C12 3.5 14.5 2.5 17.5 2.5C17 5 15 6.5 12 6Z'),
  ],
  kohlrabi: (p) => [
    round(12, 15.5, 5.5, p),
    path('M8 11.7C7.5 9 6 7 4 6'),
    path('M16 11.7C16.5 9 18 7 20 6'),
    path('M12 10C9.5 8 9.5 4.5 12 3C14.5 4.5 14.5 8 12 10Z'),
    path('M8 14.5C10 16 14 16 16 14.5'),
  ],
  watercress: () => [
    path('M12 21.5C12 16 12 13 12 9'),
    path('M12 9C8.5 8 8.5 3 12 3C15.5 3 15.5 8 12 9Z'),
    path('M12 13.5C10 9.5 5 9 4 11.5C4.5 15 9 16 12 13.5Z'),
    path('M12 13.5C14 9.5 19 9 20 11.5C19.5 15 15 16 12 13.5Z'),
    path('M12 19C10.5 16.5 7.5 16 6 17.5C7 20 10 20.5 12 19Z'),
  ],
  'green-bean': () => [
    path(
      'M4 5.5C2.5 12.5 7 19 14 20.5C16.5 21 18.5 20.5 20 19.5C17.5 18.5 16 18 13.5 16.5C9.5 14 8 10 7.5 5.5C6.5 4.5 5 4.5 4 5.5Z',
    ),
    path('M5.8 4.8L5.8 3'),
    dot(6, 10),
    dot(8.5, 14.5),
    dot(12.5, 18),
  ],
  'fava-bean': (p) => [
    path('M18 3C21 6 21 11 18 14.5C14.5 19 10 21.5 4 21C3.5 15 5.5 10 9.5 6.5C12.5 3.5 15.5 2.5 18 3Z'),
    round(15, 8, 2.5, p),
    round(11.5, 12.5, 2.5, p),
    round(8, 17, 2.5, p),
  ],
  'soybean-pod': () => [
    path(
      'M18.5 5.5C20.5 8 19.5 11 17 11.5C17.5 14.5 15 16.5 12 16C12 19 9 21 6 19.5C3.5 18.5 3 15.5 5 13C6 11.5 7 11 8.5 11.5C8 9 10 6.5 13 7C13.5 4.5 16.5 3.5 18.5 5.5Z',
    ),
    path('M18.5 5.5L21 3'),
    path('M6.5 16.5C7 15.5 8 14.8 9 14.8'),
    path('M11 12C11.5 11 12.5 10.3 13.5 10.3'),
  ],
  'pea-shoot': () => [
    path('M12 20.5C12 15 11 12 12 8C13 4.5 16 3 18 4.5C19.5 6.5 17.5 8.5 16 7.5C15 6.5 16 5.5 17 6'),
    path('M11.5 14C8 14.5 4 12.5 4 8C8 7.5 11.5 10 11.5 14Z'),
    path('M11.8 16C14 12.5 17 11.5 20 12.5C19 16.5 15 18 11.8 16Z'),
  ],
  'bean-sprout': () => [
    path('M13.5 10C10 12 9.5 14 11 16.5C12 19 10 20.5 4.5 20.5C10 23 16 20.5 14.5 16C13.5 14 14 12.5 16 11'),
    path('M13.5 10C10.5 7.5 11.5 3 15.5 2.5C20 2.5 21 8 18 10.5C17.3 11.1 16.6 11.2 16 11C15 10.8 14.2 10.5 13.5 10Z'),
    path('M15.5 2.5C14.5 5 14.5 8 16 11'),
  ],
  'alfalfa-sprout': () => [
    path('M8 21C9 17 5 15 7 10C7.5 8.5 7 7 6 6'),
    path('M12 21C11 16 14 14 12 9C11.5 7 12 5.5 12.5 4.5'),
    path('M16 21C15 17 19 15 17 11C16.5 9.5 17 8 18 7.5'),
    path('M6 6C4 6 3 4.5 3.5 3C5.5 3 6.5 4 6 6Z'),
    path('M12.5 4.5C12 3 13 2.5 15 2.5C15 4 14 5 12.5 4.5Z'),
    path('M18 7.5C18 5.5 19.5 4.5 21 5C21 7 19.5 8 18 7.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'brussels-sprout': P(6, ['pop'], pop([1, 2, 3, 4], [12, 13], 0.08)),
  kohlrabi: P(5, ['swing'], swing([1, 2, 3], [12, 11], 6)),
  watercress: P(5, ['swing'], swing(ALL, [12, 21.5], 5)),
  'green-bean': P(5, ['rattle'], rattle(ALL, [11.86, 11.85], 0.8)),
  'fava-bean': P(4, ['rattle'], rattle([1, 2, 3], [11.5, 12.5], 0.8)),
  'soybean-pod': P(4, ['rattle'], rattle(ALL, [12.38, 11.51], 0.8)),
  'pea-shoot': P(3, ['swing'], swing(ALL, [12, 20.5], 6)),
  'bean-sprout': P(3, ['swing'], swing(ALL, [4.5, 20.5], 4)),
  'alfalfa-sprout': P(6, ['swing'], swing(ALL, [12.19, 21], 5)),
}
