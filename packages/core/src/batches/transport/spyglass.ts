// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  spyglass: 'transport',
  'treasure-chest': 'transport',
  'flare-gun': 'transport',
  'captain-hat': 'transport',
  bollard: 'transport',
  cleat: 'transport',
  pier: 'transport',
}

export const recipes: Record<string, Recipe> = {
  spyglass: () => [
    path('M3 14.5L10 10.5L12.5 15L5.5 19Z'),
    path('M10 10.5L15 7.5L17 11L12 14'),
    path('M15 7.5L19.5 5L21 7.5L16.5 10'),
  ],
  'treasure-chest': (p) => [
    path('M3 11C3 7.5 5.5 5 8.5 5L15.5 5C18.5 5 21 7.5 21 11L21 19L3 19Z'),
    path('M3 11L21 11'),
    rect(10, 9, 4, 4.5, R(1, p, 2)),
  ],
  'flare-gun': () => [
    path('M3 9L12 9L13 8L15.5 8L15.5 13L13 13L12 12L10 12L8.5 19L4.5 19L6 12L3 12Z'),
    path('M18 10.5L21 10.5'),
    path('M18 7.5L20.5 5'),
    path('M18 13.5L20.5 16'),
  ],
  'captain-hat': (p) => [
    path('M5 14C3 11 3 8 4.5 7C6.5 5.5 9.5 4.5 12 4.5S17.5 5.5 19.5 7C21 8 21 11 19 14Z'),
    path('M5 14h14v3H5z'),
    path('M5 17c2 3 12 3 14 0'),
    round(12, 7.5, 1, p),
    path('M12 8.5L12 12M9.8 10C9.8 11.2 10.8 12 12 12S14.2 11.2 14.2 10'),
  ],
  bollard: () => [
    path('M8 20L8 9C6 8.5 6 4.5 8.5 4.5L15.5 4.5C18 4.5 18 8.5 16 9L16 20'),
    path('M5 20L19 20'),
    path('M8 9L16 9'),
    path('M8 13L16 13'),
  ],
  cleat: (p) => [
    path('M2.5 4.5C5 6.5 8 7 12 7S19 6.5 21.5 4.5C22 8.5 19 11 16 11L8 11C5 11 2 8.5 2.5 4.5Z'),
    path('M9 11L8 16M15 11L16 16'),
    rect(4, 16, 16, 3.5, R(1.5, p, 1.75)),
    path('M9.01 6.88L12 11M13 7L16 11C17.5 13 19.5 12.5 21.5 14'),
  ],
  pier: (p) => [
    rect(3, 4.5, 18, 3.5, R(0.5, p, 1.75)),
    path('M6 8L6 14.5'),
    path('M12 8L12 14.5'),
    path('M18 8L18 14.5'),
    path('M3 18C4.5 16.5 6 16.5 7.5 18S10.5 19.5 12 18S15 16.5 16.5 18S19.5 19.5 21 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  spyglass: P(3, ['rise'], lift(ALL, [12, 12], -1)),
  'treasure-chest': P(3, ['open'], lift(0, [12, 5], 0.8)),
  'flare-gun': P(4, ['recoil'], swing(ALL, [3, 19], -6)),
  'captain-hat': P(5, ['tip'], swing(ALL, [12, 19.25], 6)),
  bollard: P(4, ['bounce'], lift(ALL, [12, 20], 1)),
  cleat: P(4, ['press'], press(ALL, [12, 19.5], 1)),
  pier: P(5, ['lift'], lift(4, [12, 18], 1)),
}
