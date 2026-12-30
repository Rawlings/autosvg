// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  radicchio: 'produce',
  fennel: 'produce',
  celery: 'produce',
  celeriac: 'produce',
  rhubarb: 'produce',
  zucchini: 'produce',
  'butternut-squash': 'produce',
  'acorn-squash': 'produce',
  'pattypan-squash': 'produce',
  'sweet-potato': 'produce',
}

export const recipes: Record<string, Recipe> = {
  radicchio: (p) => [
    round(12, 12, 9.5, p),
    path('M12 21.5C12 14 9 9 4 7'),
    path('M12 21.5C12 14 15 9 20 7'),
    path('M12 21.5L12 3.5C11 5 9.5 6 7.5 6.5'),
    path('M12 12l3-4'),
  ],
  fennel: () => [
    path('M12 12C16 12 18.5 14.5 18.5 17S16 21.5 12 21.5S5.5 19.5 5.5 17S8 12 12 12Z'),
    path('M9 12.5L7 5M12 12L12 3M15 12.5L17 5'),
    path('M7 5L4.5 4M7 5L8 2M12 3L10 1.5M12 3L14 1.5M17 5L19.5 4M17 5L16 2'),
    path('M9.45 21.19C8.5 17 9.5 14 12 12C14.5 14 15.5 17 14.55 21.19'),
  ],
  celery: () => [
    path(
      'M8 21.5L16 21.5C17 17.5 17 13.5 16.5 9.5L13.5 9.5L13.5 17.5M13.5 17.5L13.5 8.5L10.5 8.5L10.5 17.5M10.5 17.5L10.5 9.5L7.5 9.5C7 13.5 7 17.5 8 21.5Z',
    ),
    path('M7.5 9.5C4.5 9.5 3 7 4 5C4 3 6.5 2 8 3.5C10 3.5 10.5 6.5 9.5 9.5'),
    path('M13.5 8.5C11 7.5 10.5 4.5 12.5 3.5C13 1.5 15.5 1.5 16 3.5C18 4 18 6.5 15.5 9.5'),
    path('M16.5 9.5C19 9.5 20.5 8 20 6S17.5 4 16 5.5'),
  ],
  celeriac: () => [
    path('M7 10C9 8.5 15 8.5 17 10S20 14 18.5 16.5S15 20 12 20S7 19 5.5 16.5S5 11.5 7 10Z'),
    path('M8.15 9.42C7.5 6 6 4 4 3M12 9L12 2M16 9C16.5 6 18 4 20 3'),
    path('M7.37 18.67L6 22M12 20L12 22.5M16.5 18.5L18 22'),
    path('M9 13C10.5 12 11.5 13 12.5 12.5M13 16C14 16.5 15 16 15.5 15.5'),
  ],
  rhubarb: () => [
    path('M8.5 22C8 17 7.5 13 6 9.5'),
    path('M13 22C13 17 13.5 13 15 10'),
    path('M6 9.5C3 9 1.5 6.5 3 4.5C3.5 2 6.5 1.5 8 3C10 2.5 12 4.5 10.5 6.5C10.5 8.5 8.5 10 6 9.5Z'),
    path('M15 10C12.5 9 12 6 14 5C14.5 2.5 17.5 1.5 19 3.5C21.5 3.5 22.5 6.5 21 8C21 10.5 18 11.5 15 10Z'),
    path('M11 22C11 19 10.5 17 9.5 15'),
  ],
  zucchini: () => [
    path('M4.5 16.5C8.5 14 12.5 10 16 5.5C17.5 4.5 19.5 6 19 8C17 14 12 19.5 7 21C4 21.8 2 18.5 4.5 16.5Z'),
    path('M16.99 5.18L18.5 2.5L21 4L19 7'),
    path('M7.5 17.5C10.5 15.5 13 13 15.5 9.5'),
  ],
  'butternut-squash': () => [
    path(
      'M9.5 5L14.5 5C15 8 15 10 16 12S19.5 14.5 19.5 17.5C19.5 20 16.5 22 12 22S4.5 20 4.5 17.5C4.5 14.5 7 14 8 12S9 8 9.5 5Z',
    ),
    path('M12 5L12 2L14.5 2'),
    path('M9 16C9 18 9.5 19 10.5 20'),
  ],
  'acorn-squash': () => [
    path('M12 6.5C15 4.5 21 6 21 12S15 20 12 22C9 20 3 18 3 12S9 4.5 12 6.5Z'),
    path('M12 6.5L12 22'),
    path('M12 6.5C8 8.5 6.5 13.5 9.05 20.28'),
    path('M12 6.5C16 8.5 17.5 13.5 14.95 20.28'),
    path('M12 6.5L12 3L14.5 1.5'),
  ],
  'pattypan-squash': () => [
    path(
      'M9 7C10 6 14 6 15 7C17 7 18 8 18 9.5C20 9.5 22 11 22 13C20.5 13 20 14.5 20.5 16C19 15.5 17.5 16.5 17.5 18C16 17 14 17 12 19C10 17 8 17 6.5 18C6.5 16.5 5 15.5 3.5 16C4 14.5 3.5 13 2 13C2 11 4 9.5 6 9.5C6 8 7 7 9 7Z',
    ),
    path('M12 6.25L12 4L14.5 4'),
    path('M6 9.5C8 12 16 12 18 9.5'),
  ],
  'sweet-potato': () => [
    path('M3 19C4 17 5 16 6 13C7.5 8.5 11 5 15.5 5C19 5 20.5 7.5 20 10.5C19 15.5 14 18.5 10 19C7 19.3 5.5 19 3 19Z'),
    path('M19.09 6.42L21.5 4'),
    path('M9 12L11 13M13 9L15 9.5M13 15L14.95 17.24'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  radicchio: P(5, ['roll'], swing(ALL, [12, 12], 8)),
  fennel: P(4, ['sway'], swing([1, 2], [12, 12], 5)),
  celery: P(4, ['sway'], swing([1, 2, 3], [11.89, 9.5], 5)),
  celeriac: P(4, ['sway'], swing(1, [12, 9], 5)),
  rhubarb: P(5, ['sway'], swing(ALL, [12.06, 22], 5)),
  zucchini: P(3, ['rock'], swing(ALL, [12.18, 11.81], 8)),
  'butternut-squash': P(3, ['rock'], swing(ALL, [12, 22], 8)),
  'acorn-squash': P(5, ['rock'], swing(ALL, [12, 22], 8)),
  'pattypan-squash': P(3, ['spin'], swing(ALL, [12, 11.5], 10)),
  'sweet-potato': P(3, ['rock'], swing(ALL, [12.25, 11.57], 8)),
}
