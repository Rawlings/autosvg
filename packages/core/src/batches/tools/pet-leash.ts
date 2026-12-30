// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pet-leash': 'tools',
  'retractable-leash': 'tools',
  'dog-muzzle': 'tools',
  'pet-tag': 'tools',
  'clicker-trainer': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'pet-leash': (p) => [
    path('M9 8.5C6 11 3 9.5 3 6.5S6 2.5 8.5 3.5S12 6.5 9 8.5Z'),
    path('M9 8.5C13 12 8 15.5 11 18.5S15.5 20 15.5 16.5'),
    round(15.5, 15, 1.5, p),
    path('M16.5 14L19 11.5C20.5 10 21 8 19.5 7S16.5 7 17 9'),
  ],
  'retractable-leash': () => [
    path(
      'M3 10C3 6 6 4 10 4S17 6 17 10L17 11C17 12.5 16 13.5 14.5 13.5L12 13.5L11 18.5C10.8 19.5 10 20 9 20L7 20C5.5 20 4.7 19 5 17.5L6 12.5C4 12.5 3 11.5 3 10Z',
    ),
    path('M7 9.5C7 7 14 7 14 9.5S7 12 7 9.5Z'),
    path('M17 9.5L19.5 9.5'),
    path('M19.5 9.5L19.5 15'),
    path('M19.5 15C16.5 16 17.5 20 19.5 20S22 17.5 20.5 16.5'),
  ],
  'dog-muzzle': () => [
    path('M4 9L15 9L15 12C15 17 13 20 9.5 20S4 17 4 12Z'),
    path('M9.5 9L9.5 20'),
    path('M4.2 14.5L14.8 14.5'),
    path('M15 9.5C19 9 20.5 7.5 20.5 5'),
    path('M4 9C3 6 4 4 6 4S9 5 15 9'),
  ],
  'pet-tag': (p) => [
    round(12, 9.5, 3.5, p),
    path(
      'M8 13L16 13C16 11 17.2 10 18.5 10S21 11 21 12.5C21 13.5 20.5 14 20 14.5C20.5 15 21 15.5 21 16.5C21 18 19.8 19 18.5 19S16 18 16 16L8 16C8 18 6.8 19 5.5 19S3 18 3 16.5C3 15.5 3.5 15 4 14.5C3.5 14 3 13.5 3 12.5C3 11 4.2 10 5.5 10S8 11 8 13Z',
    ),
  ],
  'clicker-trainer': (p) => [
    rect(4, 8, 10, 13, R(4, p, 5)),
    round(9, 14.5, 2.5, p),
    path('M9 8C9 4 11 3 12.5 3.5S14 6.5 11.79 8.42'),
    path('M16.5 11L19 9.5'),
    path('M16.5 14.5L20 14.5'),
    path('M16.5 18L19 19.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pet-leash': P(4, ['swing'], swing(ALL, [3, 3.13], 4)),
  'retractable-leash': P(5, ['rattle'], rattle(4, [19.49, 15], 1)),
  'dog-muzzle': P(5, ['rattle'], rattle(ALL, [12.05, 4], 0.8)),
  'pet-tag': P(2, ['swing'], swing(ALL, [12, 6], 7)),
  'clicker-trainer': P(6, ['press'], press(1, [9, 14.5], 1)),
}
