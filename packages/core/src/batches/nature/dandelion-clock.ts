// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'dandelion-clock': 'nature',
  'maple-seed': 'nature',
  'seed-pod': 'nature',
  burr: 'nature',
}

export const recipes: Record<string, Recipe> = {
  'dandelion-clock': (p) => [
    round(12, 9, 1.5, p),
    path(
      'M12 7.5L12 3M13.06 7.94L15.86 5.14M13.5 9L18 9M13.06 10.06L15.86 12.86M10.94 7.94L8.14 5.14M10.5 9L6 9M10.94 10.06L8.14 12.86',
    ),
    path(
      'M10.5 3L13.5 3M16.8 4.2L18 5.4M19.5 7.5L19.5 10.5M18 13L16.8 14.2M7.2 4.2L6 5.4M4.5 7.5L4.5 10.5M6 13L7.2 14.2',
    ),
    path('M12 10.5C11 14.5 12 17.5 13 21'),
  ],
  'maple-seed': () => [
    path('M6.5 17C5 15.5 5.5 13 7.5 13S11.5 13.5 11 15.5S8 18.5 6.5 17Z'),
    path('M8.5 13C10.5 7 15.5 3 20.5 3.5C21.5 8.5 17 14.5 11 15'),
    path('M10.5 12.5C13.5 9.5 16.5 6.5 18.5 5'),
    path('M6.5 17L3.5 20.5'),
  ],
  'seed-pod': (p) => [
    path('M3.5 20.5C4 10 10 3.5 20.5 3.5C20 14 14 20 3.5 20.5Z'),
    round(8.5, 15.5, 2, p),
    round(12.5, 11.5, 2, p),
    round(16, 8, 1.5, p),
  ],
  burr: (p) => [
    round(12, 12, 4.5, p),
    path(
      'M12 7.5L12 3.5C14 3.5 14.5 5 13.5 6M15.18 8.82L18 6C19.4 7.4 18.7 8.8 17.3 8.8M16.5 12L20.5 12C20.5 14 19 14.5 18 13.5M15.18 15.18L18 18C16.6 19.4 15.2 18.7 15.2 17.3M12 16.5L12 20.5C10 20.5 9.5 19 10.5 18M8.82 15.18L6 18C4.6 16.6 5.3 15.2 6.7 15.2M7.5 12L3.5 12C3.5 10 5 9.5 6 10.5M8.82 8.82L6 6C7.4 4.6 8.8 5.3 8.8 6.7',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'dandelion-clock': P(4, ['swing'], swing(ALL, [12, 21], 8)),
  'maple-seed': P(4, ['swing'], swing(ALL, [3.5, 20.5], 10)),
  'seed-pod': P(4, ['pop'], pop([1, 2, 3], [12, 12], 0.15)),
  burr: P(2, ['swing'], swing(ALL, [12, 12], 12)),
}
