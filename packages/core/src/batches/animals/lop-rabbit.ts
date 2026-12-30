// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'lop-rabbit': 'animals',
  'hermit-crab': 'animals',
  lovebird: 'animals',
  finch: 'animals',
  tarantula: 'animals',
}

export const recipes: Record<string, Recipe> = {
  'lop-rabbit': (p) => [
    path(
      'M11.5 10.5C12 6 14 4.5 17 5C19.5 5.5 21.5 8 21 11C20.6 12.8 19.2 13.5 17.5 13.5C18 15.5 18 17 18 19L7.5 19C5 19 3.5 17 3.5 14.5C3.5 11 7 9 11.5 10.5Z',
    ),
    path('M16 5C12.5 5.5 11 9 11 13C11 15.5 14.5 16 15 13.5S15.5 9 17.5 7.5'),
    dot(18, 9.5),
    path('M8 19C8 16.5 10 14.5 12.3 14.99'),
    round(4, 12, 1.5, p),
  ],
  'hermit-crab': () => [
    path('M10 18C8.5 12 10.5 8 14 7L16 3L17.5 7C20 8 21.5 10.5 21.5 13.5C21.5 16.3 19 18 16 18Z'),
    path('M13 10.5Q16 12.5 19.5 10M11 13.5Q15 16.5 21.5 13.5'),
    path('M9.89 17.53C7.5 19.5 2.5 19 2.5 15.5C2.5 13 5 11.5 7.5 12.5L5 15L9.5 14.5'),
    path('M9.81 11.58L8.5 6.5'),
    dot(8, 6.5),
    path('M12 18L10.5 21M16 18L17.5 21'),
  ],
  lovebird: () => [
    path(
      'M10.5 12.5C10.5 10.5 9 9 7 9S3.5 10.5 3.5 13C3.5 15.5 3.5 17.5 2.5 21L6 18.5C9 18.5 10.5 16 10.5 14L12 12.5Z',
    ),
    path(
      'M13.5 12.5C13.5 10.5 15 9 17 9S20.5 10.5 20.5 13C20.5 15.5 20.5 17.5 21.5 21L18 18.5C15 18.5 13.5 16 13.5 14L12 12.5Z',
    ),
    dot(7.5, 12),
    dot(16.5, 12),
    path('M12 7.5L9.5 5.5C8 4 10.3 2.2 12 4C13.7 2.2 16 4 14.5 5.5Z'),
    path('M6 18.5L18 18.5'),
  ],
  finch: () => [
    path('M15 5.5C13 3.5 9.5 4 9 7.5C8.7 9.5 7 12 2.5 15.5L7.5 16C12.5 17.5 17.5 15 18 9.5L18 8C18 7 17 6 15 5.5Z'),
    path('M18 7.5L21.5 9L17.75 10.94'),
    dot(14, 7.5),
    path('M10 11C11 13 13 13.5 15 12'),
    path('M10 16.5L10 19.5M13.5 16.5L13.5 19.5'),
    path('M6 19.5L18 19.5'),
  ],
  tarantula: (p) => [
    round(12, 15, 3.5, p),
    round(12, 9.5, 2, p),
    path('M10 9L7 6.5L6.5 3M14 9L17 6.5L17.5 3'),
    path('M10.21 10.5L6 10.5L3 8M14 10.5L18 10.5L21 8'),
    path('M8.87 13.5L5.5 13.5L3 17M15 13.5L18.5 13.5L21 17'),
    path('M9.27 17.19L7 18.5L7 21.5M14.5 17L17 18.5L17 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'lop-rabbit': P(5, ['swing'], swing(1, [16, 5], 8)),
  'hermit-crab': P(6, ['rattle'], rattle(2, [9.89, 15.43], 0.8)),
  lovebird: P(6, ['swing'], swing(0, [6, 18.5], 4), swing(1, [18, 18.5], -4)),
  finch: P(6, ['lift'], lift(ALL, [12, 19.5], 1)),
  tarantula: P(6, ['rattle'], rattle(ALL, [12, 12.25], 0.8)),
}
