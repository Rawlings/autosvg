// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  windshield: 'transport',
  'windshield-washer-jet': 'transport',
  taillight: 'transport',
  'fog-light': 'transport',
  'turn-signal-stalk': 'transport',
  'car-horn': 'transport',
  'car-antenna': 'transport',
  bumper: 'transport',
  'car-hood': 'transport',
  'car-fender': 'transport',
}

export const recipes: Record<string, Recipe> = {
  windshield: () => [
    path(
      'M7 5L17 5C18 5 18.8 5.6 19.1 6.5L21.5 16.7C21.8 18 20.9 19 19.6 18.7C15.6 17.5 8.4 17.5 4.4 18.7C3.1 19 2.2 18 2.5 16.7L4.9 6.5C5.2 5.6 6 5 7 5Z',
    ),
    path('M8 18L14 10.5'),
    path('M11 9.5L16.5 11.5'),
  ],
  'windshield-washer-jet': () => [
    path('M7 20.5C7 17.5 9 15.5 12 15.5S17 17.5 17 20.5'),
    path('M3 20.5L21 20.5'),
    path('M10.5 12.5C10 8.5 8 6.5 4.5 7'),
    path('M13.5 12.5C14 8.5 16 6.5 19.5 7'),
    path('M12 12V4'),
  ],
  taillight: () => [
    path('M3 6L8 6C12.5 6 15.5 8.5 15.5 12S12.5 18 8 18L4.5 18C3.5 18 3 17.3 3 16Z'),
    path('M3 12L15.5 12'),
    path('M8 6L8 18'),
    path('M18.5 8.5L21 7'),
    path('M18.5 12L21.5 12'),
    path('M18.5 15.5L21 17'),
  ],
  'fog-light': () => [
    path('M13 4.5C18 4.5 21.5 7.7 21.5 12S18 19.5 13 19.5C11.7 19.5 11 16.1 11 12S11.7 4.5 13 4.5Z'),
    path('M2.5 6.5L9.5 8M2.5 11L9.5 12.5M2.5 15.5L9.5 17'),
    path('M6.5 3.5C4.5 6.3 8.5 9.2 6.5 12S8.5 17.7 6.5 20.5'),
  ],
  'turn-signal-stalk': (p) => [
    round(18, 12, 3.5, p),
    path('M14.5 12L6.5 12'),
    rect(2.5, 10, 4, 4, R(1.5, p, 2)),
    pline(
      [
        [6.5, 6.5],
        [9, 4],
        [11.5, 6.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [6.5, 17.5],
        [9, 20],
        [11.5, 17.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'car-horn': () => [
    path('M9.5 9.5C12 9 14 7.5 15 5L15 19C14 16.5 12 15 9.5 14.5Z'),
    path('M9.5 9.5L6 9.5C2 9.5 2 17.5 6 17.5L8.5 17.5C10.5 17.5 10.5 15 8.5 15L7 15C5.5 15 5.5 14.5 5.5 14.5'),
    path('M17.5 9.5C18.7 11 18.7 13 17.5 14.5M20 7.5C22 10 22 14 20 16.5'),
  ],
  'car-antenna': () => [
    path('M4 20.5C8.5 20 12 16 16 12C17.5 14.5 18.5 17.5 18.5 20.5'),
    path('M2.5 20.5L21.5 20.5'),
    path('M12 8.5C13.5 6.3 16.8 6 18.8 8'),
    path('M10 6C13 2.8 18.5 2.5 21.5 5.5'),
  ],
  bumper: () => [
    path(
      'M2.5 7L6.5 7L8.5 9.5L15.5 9.5L17.5 7L21.5 7L21.5 14C21.5 15.7 20.2 17 18.5 17L5.5 17C3.8 17 2.5 15.7 2.5 14Z',
    ),
    path('M8.5 13.5L15.5 13.5'),
    dot(5.5, 12.5),
    dot(18.5, 12.5),
  ],
  'car-hood': (p) => [
    path(
      'M13 12L18.5 12C20.5 12 21.5 13.2 21.5 15L21.5 17.5L19 17.5M15 17.5L9 17.5M5 17.5L2.5 17.5L2.5 11C2.5 9 3.5 8 5 6L11 6L13 12L13 12',
    ),
    path('M13 12L20.5 5'),
    path('M17.5 7.8L17.5 12'),
    round(7, 17.5, 2, p),
    round(17, 17.5, 2, p),
  ],
  'car-fender': (p) => [
    path('M3 16L3 10C3 7 5 5 8 5L13 5C17.5 5 21.5 8 21.5 12L21.5 16L19 16A7 6.5 0 0 0 5 16Z'),
    round(12, 16, 3.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  windshield: P(3, ['swing'], swing([1, 2], [8, 18], 14)),
  'windshield-washer-jet': P(5, ['stagger'], ...stagger([2, 3, 4], { x: 0, y: -1 })),
  taillight: P(6, ['stagger'], pop([3, 4, 5], [20, 12], 0.15)),
  'fog-light': P(3, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'turn-signal-stalk': P(5, ['swing'], swing([1, 2], [18, 12], 10)),
  'car-horn': P(3, ['rattle'], rattle(ALL, [12.25, 12], 0.8)),
  'car-antenna': P(4, ['stagger'], ...stagger([2, 3], { x: 0, y: -1 })),
  bumper: P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'car-hood': P(5, ['swing'], swing([1, 2], [13, 12], 12)),
  'car-fender': P(2, ['bounce'], lift(1, [12, 19.5], 1)),
}
