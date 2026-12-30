// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, swing, wave } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  enoki: 'produce',
  daikon: 'produce',
  'lotus-root': 'produce',
  'bamboo-shoot': 'produce',
  yuzu: 'produce',
  persimmon: 'produce',
}

export const recipes: Record<string, Recipe> = {
  enoki: () => [
    path('M10 21.5C10 16 8 11.5 5 9'),
    path('M12 21.5L12 6'),
    path('M14 21.5C14 16 16 11.5 19 9'),
    path('M2.5 9C2.5 5 7.5 5 7.5 9Z'),
    path('M9.5 6C9.5 1.5 14.5 1.5 14.5 6Z'),
    path('M16.5 9C16.5 5 21.5 5 21.5 9Z'),
    path('M7 21.5L17 21.5'),
  ],
  daikon: () => [
    path('M8 10C8 9 9.8 8.5 12 8.5S16 9 16 10L16 16C16 19 14.2 20.3 12 20.3S8 19 8 16Z'),
    path('M12 20.3L12 21.5'),
    path('M8 12.5L11 12.5'),
    path('M16 15.5L13 15.5'),
    path('M12 8.5L12 3'),
    path('M10 8.5C9.5 6 7.5 5 5 5C5 7.5 7 8.5 10 8.5Z'),
    path('M14 8.5C14.5 6 16.5 5 19 5C19 7.5 17 8.5 14 8.5Z'),
  ],
  'lotus-root': (p) => [
    round(12, 12, 9, p),
    round(12, 12, 1.5, p),
    round(12, 7, 2, p),
    round(16.5, 10.5, 2, p),
    round(15, 16, 2, p),
    round(9, 16, 2, p),
    round(7.5, 10.5, 2, p),
  ],
  'bamboo-shoot': () => [
    path('M12 2.5C16 6.5 19 13.5 19 19.5C19 20.5 18 21 17 21L7 21C6 21 5 20.5 5 19.5C5 13.5 8 6.5 12 2.5Z'),
    path('M5.5 15.5C10.5 14.5 15 11.5 16.06 8.23'),
    path('M18.76 16.46C14.5 16 9.5 14 7.36 9.43'),
  ],
  yuzu: () => [
    path(
      'M12 7.5Q14.5 6.7 16 8Q18.8 8.2 19.5 10.5Q21.5 12 20.7 14.5Q21.2 17.2 19 18.5Q18 21 15.3 21Q13.8 22 12 21.3Q10.2 22 8.7 21Q6 21 5 18.5Q2.8 17.2 3.3 14.5Q2.5 12 4.5 10.5Q5.2 8.2 8 8Q9.5 6.7 12 7.5Z',
    ),
    path('M12 7.5L12 4.88'),
    path('M12 5C13.5 3 16.5 2.5 18.5 4C17 6.2 14 6.7 12 5Z'),
    dot(8, 13),
    dot(10, 17),
    dot(15.5, 16),
  ],
  persimmon: () => [
    path('M7 8.5C4.5 9.5 3 11.5 3 14C3 18.5 6.5 21 12 21S21 18.5 21 14C21 11.5 19.5 9.5 17 8.5'),
    path(
      'M12 6.5C10 4.5 7 5 5.5 6.5C6 8.5 7.5 9 9.5 9C9.5 11 10.5 12.5 12 12.5S14.5 11 14.5 9C16.5 9 18 8.5 18.5 6.5C17 5 14 4.5 12 6.5Z',
    ),
    path('M12 6.5L12 3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  enoki: P(7, ['wobble'], swing([0, 1, 2, 3, 4, 5], [12, 21.5], 5)),
  daikon: P(7, ['wobble'], swing([4, 5, 6], [12, 8.5], 8)),
  'lotus-root': P(7, ['spin'], on([1, 2, 3, 4, 5, 6], [12, 11.5], wave(1, { n: 2, r: 12 }))),
  'bamboo-shoot': P(3, ['pop'], pop(ALL, [12, 21], 0.1)),
  yuzu: P(6, ['bounce'], lift(ALL, [12, 21.59], 0.8)),
  persimmon: P(3, ['bounce'], lift(ALL, [12, 21], 1)),
}
