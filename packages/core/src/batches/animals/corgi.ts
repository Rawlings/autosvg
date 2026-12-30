// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  corgi: 'animals',
  husky: 'animals',
  beagle: 'animals',
  pug: 'animals',
  'sphynx-cat': 'animals',
  'persian-cat': 'animals',
}

export const recipes: Record<string, Recipe> = {
  corgi: () => [
    path(
      'M5.5 9.5L5 3.5L8 7L11 3.5L11 10.5L17 10.5C19.8 10.5 21.5 12 21.5 14.5C21.5 15.5 21 16.3 20 16.5L20 20L17.5 20L17.5 17L11 17L11 20L8.5 20L8.5 15.5C7 15 6 14 5.5 13L2.5 12.5L2.5 10.5Z',
    ),
    dot(7.5, 10),
  ],
  husky: () => [
    path('M4 3.5L9 7C11 6.3 13 6.3 15 7L20 3.5L20 12L21 15.5L17.5 16C16.5 19 14.5 21 12 21S7.5 19 6.5 16L3 15.5L4 12Z'),
    path('M7.5 14C7.5 10.5 10.5 9.5 12 12C13.5 9.5 16.5 10.5 16.5 14'),
    dot(9.5, 14),
    dot(14.5, 14),
    path('M10.8 17L13.2 17L12 18.3Z'),
  ],
  beagle: () => [
    path('M8 6C9.5 3.5 14.5 3.5 16 6'),
    path('M8 6C4.5 5.5 2.5 10 2.5 14.5C2.5 17 7 17.5 7.5 14L8 9'),
    path('M16 6C19.5 5.5 21.5 10 21.5 14.5C21.5 17 17 17.5 16.5 14L16 9'),
    path('M7.25 14.89C7.5 19 9.5 20.5 12 20.5S16.5 19 16.75 14.89'),
    path('M10.5 15L13.5 15L12 16.5ZM12 16.5L12 18'),
    path('M10 11h.01M14 11h.01'),
  ],
  pug: () => [
    path('M6 7C7.5 5 9.5 4 12 4S16.5 5 18 7C19.5 9 20 11 20 13C20 17.5 16.5 20.5 12 20.5S4 17.5 4 13C4 11 4.5 9 6 7Z'),
    path('M7 6C4.5 4.5 2.5 6 2.5 9.5C4 10.5 5.5 10 6.5 8.5'),
    path('M17 6C19.5 4.5 21.5 6 21.5 9.5C20 10.5 18.5 10 17.5 8.5'),
    path('M9.5 8.5Q12 7 14.5 8.5'),
    path('M8 17.5C8 15 9.8 13.5 12 13.5S16 15 16 17.5M10.8 16L13.2 16'),
    path('M7.5 12L9.5 12M14.5 12L16.5 12'),
  ],
  'sphynx-cat': () => [
    path(
      'M3 3.5C7 4 9 6 9.5 8C11 7.5 13 7.5 14.5 8C15 6 17 4 21 3.5C21.5 7.5 20.5 11 18 13C18 17 15 20.5 12 20.5S6 17 6 13C3.5 11 2.5 7.5 3 3.5Z',
    ),
    path('M10 10.5C11.3 9.8 12.7 9.8 14 10.5'),
    path('M8 13.5Q9.5 12.5 10.5 14'),
    path('M16 13.5Q14.5 12.5 13.5 14'),
    path('M11 16.5L13 16.5L12 17.5Z'),
  ],
  'persian-cat': () => [
    path(
      'M5 4L9 7C11 6.5 13 6.5 15 7L19 4L19.5 10C20.7 11 21.3 12.5 21 14L21.5 16.5L19 17C17.5 19.5 15 20.5 12 20.5S6.5 19.5 5 17L2.5 16.5L3 14C2.7 12.5 3.3 11 4.5 10Z',
    ),
    dot(8.5, 13),
    dot(15.5, 13),
    path('M11 13.5L13 13.5L12 14.5Z'),
    path('M10 17C10.5 15.5 13.5 15.5 14 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  corgi: P(2, ['lift'], lift(ALL, [12, 20], 1)),
  husky: P(5, ['lift'], lift(ALL, [12, 21], 1)),
  beagle: P(6, ['swing'], swing(1, [8, 6], 6), swing(2, [16, 6], -6)),
  pug: P(6, ['rattle'], rattle(ALL, [12, 12.25], 0.8)),
  'sphynx-cat': P(5, ['pop'], pop(ALL, [12, 12], 0.08)),
  'persian-cat': P(5, ['lift'], lift(ALL, [12, 20.5], 1)),
}
