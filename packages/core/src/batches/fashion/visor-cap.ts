// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'visor-cap': 'fashion',
  'hair-claw': 'fashion',
  ascot: 'fashion',
  'shoelace-charm': 'fashion',
  gaiter: 'fashion',
  'stud-earring': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'visor-cap': () => [
    path('M4.5 6.5C9 4 15 4 19.5 6.5L19.5 12.5C15 10 9 10 4.5 12.5Z'),
    path('M4.5 12.5C2.5 14.5 2.5 17.5 3.5 19C8.5 15.5 15.5 15.5 20.5 19C21.5 17.5 21.5 14.5 19.5 12.5'),
  ],
  'hair-claw': (p) => [
    path('M9 3.5C4 8 3 14 7 20.5L8.5 17L10.5 19.5L12 16'),
    path('M15 3.5C20 8 21 14 17 20.5L15.5 17L13.5 19.5L12 16'),
    path('M9 3.5L12 9L15 3.5'),
    round(12, 11, 2, p),
  ],
  ascot: () => [
    path('M7.5 3L3 8.5L7 21.5M16.5 3L21 8.5L17 21.5'),
    path('M7.5 3C9.5 5.5 14.5 5.5 16.5 3'),
    path('M9.5 8C10.5 6.5 13.5 6.5 14.5 8C15 9.5 14 11 13.5 11.5L10.5 11.5C10 11 9 9.5 9.5 8Z'),
    path('M10.5 11.5C9 14 8 17 9.5 19L12 21.5L14.5 19C16 17 15 14 13.5 11.5'),
  ],
  'shoelace-charm': () => [
    path('M3 3.5L8 3.5C9 6.5 12 8 15 8C19 8.5 21.5 9.5 21.5 12.5L21.5 14L3 14Z'),
    path('M10.3 6.58L12 4.5M13 8L15 5.5'),
    path('M8 14C7 15.5 7.5 16 8 16.71'),
    path('M8 20.5C6 19.3 5.2 18.5 5.2 17.5C5.2 16 7.2 15.7 8 17C8.8 15.7 10.8 16 10.8 17.5C10.8 18.5 10 19.3 8 20.5Z'),
  ],
  gaiter: () => [
    path('M6 3L14 3L13.5 13C13.5 14.5 14.5 15.5 16 17L4 18L6 13Z'),
    path('M6 6L13.85 6'),
    path('M16 17C18.5 17.5 20 18.5 20 21L4 21L4 18'),
    path('M10 6L10 17.5'),
    path('M8 9L12 9'),
    path('M8 12.5L12 12.5'),
  ],
  'stud-earring': (p) => [
    path(
      'M6 9C6 5 9 2.5 12.5 2.5S19 5.5 19 9.5C19 12.5 16.5 13.5 15.5 15.5C14.5 18 14 21.5 11 21.5C9 21.5 8 20 8 18.5',
    ),
    path('M9.5 9.5C9.5 7.5 11 6.5 12.5 6.5S15.5 7.5 15.5 9.5C15.5 11 13.5 11.5 13.5 13'),
    poly(
      [
        [11, 15],
        [13, 17],
        [11, 19],
        [9, 17],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'visor-cap': P(2, ['lift'], lift(ALL, [12, 11.81], 1)),
  'hair-claw': P(4, ['press'], press(ALL, [12, 12], 1)),
  ascot: P(4, ['swing'], swing([2, 3], [12, 6.88], 3)),
  'shoelace-charm': P(4, ['swing'], swing([2, 3], [8, 14], 12)),
  gaiter: P(6, ['lift'], lift(ALL, [12, 12], 1)),
  'stud-earring': P(3, ['pop'], pop(2, [11, 17], 0.2)),
}
