// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hair-bun': 'beauty',
  'bob-haircut': 'beauty',
  'curly-hair': 'beauty',
  'long-hair': 'beauty',
  'pixie-cut': 'beauty',
  mohawk: 'beauty',
  dreadlocks: 'beauty',
  'afro-hairstyle': 'beauty',
  'hair-strand': 'beauty',
}

export const recipes: Record<string, Recipe> = {
  'hair-bun': (p) => [round(12, 14, 7, p), round(12, 5, 2.5, p), path('M5.2 12.5c4 0 7.5-1.5 9-4c.8 2 2.5 3.5 4.6 4')],
  'bob-haircut': () => [
    path('M3.5 17V11c0-5 3.5-8 8.5-8s8.5 3 8.5 8v6H16v-7c-2.5-.7-5.5-.7-8 0v7z'),
    path('M8 16c0 3 2 4.5 4 4.5s4-1.5 4-4.5'),
  ],
  'curly-hair': () => [
    path(
      'M7.5 20c-2 1-4-.5-3.2-3c-2-1-1.8-4 .2-5c-1-2.5 0-4.5 1.5-5c0-2.5 2.5-4 4.5-3c1-1.5 2-1.5 3 0c2-1 4.5.5 4.5 3c1.5.5 2.5 2.5 1.5 5c2 1 2.2 4 .2 5c.8 2.5-1.2 4-3.2 3',
    ),
    path('M8 11c3 0 5-.5 6-2c.5 1 1 2 2 2v4c0 2.5-2 4-4 4s-4-1.5-4-4z'),
  ],
  'long-hair': () => [
    path(
      'M3 20.5C5 18.5 5 15 5 11C5 6 8 3 12 3S19 6 19 11C19 15 19 18.5 21 20.5C19 21.5 16.5 21.5 15.5 20M8.5 20C7.5 21.5 5 21.5 3 20.5Z',
    ),
    path('M8.5 11c3 0 5-1 6-2.5c.5 1 1 2 1.5 2v3c0 2.5-2 4.5-4 4.5s-4-2-4-4.5z'),
  ],
  'pixie-cut': () => [
    path('M5 13C4 7 7.5 3 12.5 3S20 7 19 13c-1.5-1-2-2.5-2.2-4.5C14 11 10.5 12 7.2 11.5C7 12.5 6 13 5 13z'),
    path('M7.2 11.5C7.2 16.5 9.5 20 12 20S17 16.5 17.14 10.4'),
  ],
  mohawk: () => [
    path(
      'M8 10C6.5 10.8 6 12 6 13.5L4 16.5L6 17L6 18.7C6 20.2 7.5 20.7 10 20.5L10 21.5L16 21.5L16 18C18 16 19 12.5 16.5 10.5',
    ),
    path('M8 10L5.5 5.5L9.5 7L10.5 3L13 7L17 4.5L16.5 9L20 10L16.5 12.5'),
    dot(9.5, 13.5),
  ],
  dreadlocks: () => [
    path(
      'M3 18V11c0-5 4-8 9-8s9 3 9 8v7c0 2-3 2-3 0v1.5c0 2-3 2-3 0V10c-2.5 0-4-.5-4.5-1.5C10 9.5 9.5 10 9 10v9.5c0 2-3 2-3 0V18c0 2-3 2-3 0z',
    ),
    path('M6 18v-7M18 18v-7'),
    path('M9 15c0 2.5 1.5 3.5 3 3.5s3-1 3-3.5'),
  ],
  'afro-hairstyle': () => [
    path(
      'M8 17c-2.5 1-4.8-.5-4.2-3c-1.8-1.5-1.3-4.5.7-5.5c-.5-3 1.5-5 4-4.5c1.5-2 5.5-2 7 0c2.5-.5 4.5 1.5 4 4.5c2 1 2.5 4 .7 5.5c.6 2.5-1.7 4-4.2 3',
    ),
    path('M8 17v-5c1.5 0 3-.5 4-2c1 1.5 2.5 2 4 2v5c0 2.5-2 4-4 4s-4-1.5-4-4z'),
  ],
  'hair-strand': () => [
    path('M12 16.5C7 12 17 8 12 2.5'),
    path('M12 16.5c-1.8 1.2-2.5 2.5-1.5 4s3 1 3.2-.5s-.4-2.8-1.7-3.5z'),
    path('M3.5 14.5L8 14.5'),
    path('M15 14.5L20.5 14.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hair-bun': P(3, ['press'], press(1, [12, 7.5], 0.8)),
  'bob-haircut': P(2, ['swing'], swing(ALL, [12, 3], 6)),
  'curly-hair': P(2, ['swing'], swing(ALL, [12, 2.88], 6)),
  'long-hair': P(2, ['swing'], swing(ALL, [12, 3], 6)),
  'pixie-cut': P(2, ['swing'], swing(ALL, [12.02, 20], 6)),
  mohawk: P(3, ['rattle'], rattle(1, [12.75, 12.5], 0.8)),
  dreadlocks: P(3, ['swing'], swing(ALL, [12, 3], 6)),
  'afro-hairstyle': P(2, ['press'], press(0, [12, 9.91], 0.8)),
  'hair-strand': P(4, ['swing'], swing(0, [12, 16.5], 8)),
}
