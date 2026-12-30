// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  beetle: 'science',
  caterpillar: 'science',
  chrysalis: 'science',
  'bird-egg': 'science',
  nest: 'science',
  terrarium: 'science',
  fern: 'science',
  'moss-clump': 'science',
}

export const recipes: Record<string, Recipe> = {
  beetle: () => [
    path('M12 8C15.2 8 17 10.3 17 14C17 18 14.8 21 12 21S7 18 7 14C7 10.3 8.8 8 12 8Z'),
    path('M9.3 8.8C9.3 6.8 10.4 5.5 12 5.5S14.7 6.8 14.7 8.8'),
    path('M12 8L12 21'),
    path('M10.58 5.92L8.5 3M13.42 5.92L15.5 3'),
    path('M7.19 12.04L4 9.5M7 15L3.5 15M7.8 18L5 21'),
    path('M16.81 12.04L20 9.5M17 15L20.5 15M16.2 18L19 21'),
  ],
  caterpillar: (p) => [
    round(17.5, 10.5, 3.5, p),
    path('M15 13C14 9.5 9.5 10 9.5 13.5C8.5 10 3 10.5 3 15C3 17 4.5 18 6.5 18L16.5 18C18 18 19 16 18.8 13.8'),
    path('M9.5 13.5L9.5 18'),
    path('M6 18L6 20.5M11 18L11 20.5M16 18L16 20.5'),
    path('M16.5 7.2L15.5 4M19.44 7.59L21 4.5'),
    dot(18.5, 10),
  ],
  chrysalis: () => [
    path('M5 3L19 3'),
    path('M12 3L12 6'),
    path('M12 6C15 6 17 8.5 17 11.5C17 15.5 14 19 12 21.5C10 19 7 15.5 7 11.5C7 8.5 9 6 12 6Z'),
    path('M7.06 12.5C9.7 14.5 14.3 14.5 16.94 12.5'),
    path('M8.46 16.56C10.46 17.86 13.54 17.86 15.54 16.56'),
  ],
  'bird-egg': () => [
    path('M12 3C8.2 3 5 9.2 5 14C5 18.3 8 21 12 21S19 18.3 19 14C19 9.2 15.8 3 12 3Z'),
    dot(10, 9),
    dot(14.5, 11.5),
    dot(9, 14.5),
    dot(13.5, 17),
  ],
  nest: () => [
    path('M3 11.5L21 11.5C20.2 16.3 16.8 19 12 19S3.8 16.3 3 11.5Z'),
    path('M7 11.5C7 8 8.2 5.5 10 5.5S13 8 13 11.5'),
    path('M12.34 7.56C13.1 6.3 13.9 5.5 15 5.5C16.8 5.5 18 8 18 11.5'),
    path('M4.92 15.97C8 15 10 13.5 11.5 11.5M8.83 17.05C13.83 16.25 17.33 14.55 19.03 11.5'),
  ],
  terrarium: (p) => [
    rect(8.5, 2.5, 7, 3, R(1, p, 1.5)),
    path('M9.5 5.5C6 7 4 10 4 13.5C4 18 6 21 9 21L15 21C18 21 20 18 20 13.5C20 10 18 7 14.5 5.5'),
    path('M4.35 16.5L19.65 16.5'),
    path('M12 16.5L12 12'),
    path('M12 13.5C9 13.5 8 12 8 10C10.5 10 12 11 12 13.5ZM12 12C12 9.5 13.5 8.5 16 8.5C16 10.5 15 12 12 12Z'),
  ],
  fern: () => [
    path('M9.5 21C9.5 13.5 10 8 12.5 5C15.3 1.5 20.5 3 20.5 7.3C20.5 10.8 16 12 14.3 9.3C13.3 7.5 14.5 5.5 16.5 6'),
    path(
      'M9.6 16C6.5 16 4.5 14 4 11C7.2 11.2 9.2 13 9.6 16ZM9.5 19.5C13 19.5 15.5 17.7 16.3 14.5C12.5 14.5 10 16.3 9.5 19.5Z',
    ),
  ],
  'moss-clump': (p) => [
    path(
      'M3 20.5C3 18 4 16.5 6 16C6 13.5 8 12 10 12.8C11.2 10.8 14.5 10.8 15.5 13C18 12.5 19.5 14 19.3 16.3C20.5 17 21 18.3 21 20.5Z',
    ),
    path('M8.52 12.61L7.5 6M15.3 12.63L17 7'),
    round(7.5, 4.5, 1.5, p),
    round(17.5, 5.5, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  beetle: P(6, ['scuttle'], rattle(ALL, [12, 12], 1)),
  caterpillar: P(6, ['crawl'], lift(ALL, [12, 20.5], 1)),
  chrysalis: P(5, ['sway'], swing(ALL, [12, 3], 8)),
  'bird-egg': P(5, ['wobble'], swing(ALL, [12, 21], 8)),
  nest: P(4, ['settle'], press([1, 2], [12.5, 11.5], 1)),
  terrarium: P(5, ['grow'], pop([3, 4], [12, 16.5], 0.12)),
  fern: P(2, ['uncurl'], swing(ALL, [12.25, 21], 8)),
  'moss-clump': P(4, ['sway'], swing([1, 2, 3], [12, 12.5], 6)),
}
