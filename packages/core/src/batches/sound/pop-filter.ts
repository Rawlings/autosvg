// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pop-filter': 'sound',
  'audio-interface': 'sound',
  'reel-to-reel': 'sound',
  'minidisc-player': 'sound',
  'cd-player': 'sound',
  'walkman-player': 'sound',
  'crystal-radio': 'sound',
  'tube-radio': 'sound',
  'loudspeaker-horn': 'sound',
  'pa-speaker': 'sound',
}

export const recipes: Record<string, Recipe> = {
  'pop-filter': (p) => [
    round(10, 9.5, 7, p),
    path('M6.5 12L12.5 6'),
    path('M8 14.5L15 7.5'),
    path('M15 14.5C17.5 16.5 18.5 17.5 18.5 19.5'),
    rect(15.5, 19.5, 6, 2, R(1, p, 1)),
  ],
  'audio-interface': (p) => [
    rect(2.5, 5, 19, 12.5, R(2.5, p, 6.25)),
    round(7.5, 11.5, 3, p),
    dot(7.5, 11.5),
    round(16, 11.5, 3, p),
    path('M16 11.25L16 8.5'),
    path('M6 17.5L6 19.5M18 17.5L18 19.5'),
  ],
  'reel-to-reel': (p) => [
    round(7, 7.5, 4.5, p),
    round(17, 7.5, 4.5, p),
    dot(7, 7.5),
    dot(17, 7.5),
    path('M2.5 7.5L5 15.5M21.25 7.5L19 15.5'),
    rect(3, 15.5, 18, 6, R(2, p, 3)),
  ],
  'minidisc-player': (p) => [
    rect(3, 5.5, 15, 15, R(3, p, 7.5)),
    round(10.5, 13, 4.5, p),
    dot(10.5, 13),
    path('M7 3L11 3'),
    path('M18 9L18.5 9C20.5 9 21.5 10 21.5 12L21.5 21.5'),
  ],
  'cd-player': (p) => [
    rect(3, 3, 18, 18, R(6, p, 9)),
    round(12, 10.5, 5, p),
    round(12, 10.5, 1, p),
    dot(8.5, 18),
    dot(12, 18),
    dot(15.5, 18),
  ],
  'walkman-player': (p) => [
    rect(5, 4.5, 14, 17, R(2.5, p, 7)),
    rect(7.5, 8, 9, 6.5, R(1.5, p, 3.25)),
    dot(10, 11.5),
    dot(14, 11.5),
    path('M8 4.5L8 2.5L10.5 2.5L10.5 4.5M13.5 4.5L13.5 2.5L16 2.5L16 4.5'),
    path('M9 18L15 18'),
  ],
  'crystal-radio': (p) => [
    rect(2.5, 16.5, 19, 5, R(1.5, p, 2.5)),
    rect(5, 9, 11, 5, R(1.5, p, 2.5)),
    path('M8 9L8 14M10.5 9L10.5 14M13 9L13 14'),
    path('M6.5 14L6.5 16.5M14.5 14L14.5 16.5'),
    path('M18.5 16.5L18.5 3'),
    path('M16 3L21 3'),
  ],
  'tube-radio': (p) => [
    path('M4 21L4 10.5C4 6 7.5 2.5 12 2.5S20 6 20 10.5L20 21Z'),
    path('M8 13L8 10.5C8 8.1 9.8 6.5 12 6.5S16 8.1 16 10.5L16 13Z'),
    path('M12 6.5L12 13'),
    round(8.5, 17, 1.5, p),
    round(15.5, 17, 1.5, p),
  ],
  'loudspeaker-horn': (p) => [
    path('M19 3C17.5 3 16.5 7 16.5 12S17.5 21 19 21S21.5 17 21.5 12S20.5 3 19 3Z'),
    path('M19 3C16 7.5 13 9 8 9.5L8 14.5C13 15 16 16.5 19 21'),
    rect(2.5, 9.5, 5.5, 5, R(1.5, p, 2.5)),
    path('M11 14.96L11 20.5M8 20.5L14 20.5'),
  ],
  'pa-speaker': (p) => [
    rect(6.5, 2.5, 11, 13, R(2, p, 5.5)),
    round(12, 10, 3, p),
    path('M10 5L14 5'),
    path('M12 15.5L12 21.5'),
    path('M7 21.5L12 18L17 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pop-filter': P(5, ['rattle'], rattle([0, 1, 2], [10, 16.5], 0.8)),
  'audio-interface': P(6, ['swing'], swing(4, [16, 11.25], 40)),
  'reel-to-reel': P(6, ['swing'], swing(2, [7, 7.5], 20)),
  'minidisc-player': P(5, ['press'], press(3, [9, 3], 1)),
  'cd-player': P(6, ['pop'], pop(2, [12, 10.5], 0.25)),
  'walkman-player': P(6, ['press'], press(4, [12, 4.5], 1)),
  'crystal-radio': P(6, ['flicker'], flicker([4, 5], [18.5, 3])),
  'tube-radio': P(5, ['swing'], swing(3, [8.5, 17], 40)),
  'loudspeaker-horn': P(4, ['pop'], pop([0, 1], [8, 12], 0.08)),
  'pa-speaker': P(5, ['pop'], pop(1, [12, 10], 0.15)),
}
