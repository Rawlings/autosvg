// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ring-toss': 'play',
  'arcade-joystick': 'play',
  'arcade-button': 'play',
  'light-gun': 'play',
  'racing-wheel': 'play',
  'flight-stick': 'play',
  'dance-mat': 'play',
  'game-cartridge': 'play',
  'motion-controller': 'play',
}

export const recipes: Record<string, Recipe> = {
  'ring-toss': (p) => [
    rect(10.5, 11, 3, 10.5, R(1.5, p, 1.5)),
    path('M6 21.5L18 21.5'),
    path('M10.5 15C7.5 15.3 5.5 16 5.5 17C5.5 18 8.4 18.8 12 18.8S18.5 18 18.5 17C18.5 16 16.5 15.3 13.5 15'),
    path('M7 5.5C7 3.8 9.2 2.5 12 2.5S17 3.8 17 5.5S14.8 8.5 12 8.5S7 7.2 7 5.5Z'),
  ],
  'arcade-joystick': (p) => [
    round(12, 6, 3.5, p),
    path('M12 9.5L12 14.5'),
    rect(3.5, 14.5, 17, 7, R(3, p, 3.5)),
    dot(16.5, 18),
  ],
  'arcade-button': () => [
    path('M6.5 13L6.5 8.5C6.5 6.6 9 5 12 5S17.5 6.6 17.5 8.5L17.5 13'),
    path('M6.5 8.5C6.5 10.4 9 12 12 12S17.5 10.4 17.5 8.5'),
    path('M6.5 11C4 11.8 2.8 13 2.8 14.5C2.8 17 6.9 19 12 19S21.2 17 21.2 14.5C21.2 13 20 11.8 17.5 11'),
  ],
  'light-gun': (p) => [
    poly(
      [
        [3, 5.5],
        [18.5, 5.5],
        [18.5, 10],
        [12.5, 10],
        [11, 16],
        [6, 16],
        [7, 10],
        [3, 10],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M16 5.5L16 3'),
    path('M11.76 13L13.5 13C14.5 13 15 12 15 10'),
    path('M8.5 16C8.5 19.5 10.5 21 13.5 20.5S16 16.5 18 16S21 17 21 19'),
  ],
  'racing-wheel': (p) => [
    path('M7.5 16C5 16 3 13 3 9.5C3 5.5 7 2.5 12 2.5S21 5.5 21 9.5C21 13 19 16 16.5 16Z'),
    round(12, 9.5, 2, p),
    path('M3 9.5L10 9.5M14 9.5L21 9.5M12 11.5L12 16'),
    rect(5, 19, 5, 2.5, R(1, p, 1.25)),
    rect(14, 19, 5, 2.5, R(1, p, 1.25)),
  ],
  'flight-stick': (p) => [
    path('M9.5 15L10.3 11C9 9.8 8.5 8 9 6C9.5 3.8 10.8 2.5 12.7 2.5C15 2.5 16.5 4 16 6.5L14.5 15'),
    round(12.5, 6.5, 1, p),
    path('M9 9L6.5 10L6.5 12'),
    rect(3.5, 15, 17, 6.5, R(2, p, 3.25)),
    dot(7, 18),
  ],
  'dance-mat': (p) => [
    rect(2.5, 2.5, 19, 19, R(2.5, p, 9.5)),
    path('M9.5 8L12 5.5L14.5 8M9.5 16L12 18.5L14.5 16M8 9.5L5.5 12L8 14.5M16 9.5L18.5 12L16 14.5'),
    round(12, 12, 1.5, p),
  ],
  'game-cartridge': (p) => [
    poly(
      [
        [4.5, 2.5],
        [19.5, 2.5],
        [19.5, 16],
        [17, 16],
        [17, 21.5],
        [7, 21.5],
        [7, 16],
        [4.5, 16],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(7.5, 6, 9, 6.5, R(1.5, p, 3.25)),
    path('M10.5 17.5L10.5 21.5'),
    path('M13.5 17.5L13.5 21.5'),
  ],
  'motion-controller': (p) => [
    rect(6, 2.5, 7, 15, R(3.5, p, 3.5)),
    round(9.5, 7, 1.5, p),
    dot(9.5, 12.5),
    path('M9.5 17.5C9.5 20.5 11 21.5 13.5 21.5S17 20 16.5 18'),
    path('M16 5.5C17.5 6.5 18.2 7.8 18.2 9.5S17.5 12.5 16 13.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ring-toss': P(4, ['lift'], lift(3, [12, 5.5], 1)),
  'arcade-joystick': P(4, ['swing'], swing([0, 1], [12, 14.5], 20)),
  'arcade-button': P(3, ['press'], press([0, 1], [12, 9], 1.8)),
  'light-gun': P(4, ['press'], press([0, 1, 2], [3, 9.5], -1.2)),
  'racing-wheel': P(5, ['swing'], swing([0, 1, 2], [12, 9.5], 30)),
  'flight-stick': P(5, ['swing'], swing([0, 1, 2], [12, 15], 14)),
  'dance-mat': P(3, ['pop'], pop(ALL, [12, 12], 0.08)),
  'game-cartridge': P(4, ['press'], press(ALL, [12, 21.5], 1.2)),
  'motion-controller': P(5, ['swing'], swing([0, 1, 2, 3], [9.5, 14], 14)),
}
