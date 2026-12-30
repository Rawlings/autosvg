// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'coupling-shaft': 'industry',
  'encoder-disc': 'industry',
  'proximity-sensor': 'industry',
  'pushbutton-station': 'industry',
  'cable-carrier': 'industry',
  'hopper-funnel': 'industry',
  'mixing-tank': 'industry',
  'storage-silo': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'coupling-shaft': (p) => [
    rect(6, 6.5, 4.5, 11, R(1, p, 2.25)),
    rect(13.5, 6.5, 4.5, 11, R(1, p, 2.25)),
    path('M2.5 12L6 12'),
    path('M18 12L21.5 12'),
    path('M10.5 9L13.5 9'),
    path('M10.5 15L13.5 15'),
  ],
  'encoder-disc': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 2, p),
    path(
      'M12 5L12 7.5M17 7L15.2 8.8M19 12L16.5 12M17 17L15.2 15.2M12 19L12 16.5M7 17L8.8 15.2M5 12L7.5 12M7 7L8.8 8.8',
    ),
  ],
  'proximity-sensor': (p) => [
    rect(3, 8.5, 10, 7, R(1.5, p, 3.5)),
    path('M13 7L13 17'),
    path('M16 9C17.2 10.7 17.2 13.3 16 15'),
    path('M19 6.5C21.6 9.7 21.6 14.3 19 17.5'),
  ],
  'pushbutton-station': (p) => [rect(6, 2.5, 12, 19, R(2.5, p, 6)), round(12, 8, 3, p), round(12, 16, 3, p)],
  'cable-carrier': () => [
    path('M21.5 5L9.5 5C5.6 5 3 8 3 12S5.6 19 9.5 19L21.5 19'),
    path('M21.5 10L9.5 10C8 10 7.5 10.9 7.5 12S8 14 9.5 14L21.5 14'),
    path('M13 5L13 10M17.5 5L17.5 10M13 14L13 19M17.5 14L17.5 19M3 12L7.5 12'),
  ],
  'hopper-funnel': (p) => [
    poly(
      [
        [3.5, 3.5],
        [20.5, 3.5],
        [20.5, 7.5],
        [14, 14.5],
        [14, 17.5],
        [10, 17.5],
        [10, 14.5],
        [3.5, 7.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M3.5 7.5L20.5 7.5'),
    dot(12, 20.5),
  ],
  'mixing-tank': () => [
    path('M4.5 5.5L4.5 16.5C4.5 19 7.5 21 12 21S19.5 19 19.5 16.5L19.5 5.5'),
    path('M3 5.5L21 5.5'),
    path('M12 2.5L12 15.5'),
    path('M8.5 14C8.5 16.5 12 16.5 12 15.5C12 16.5 15.5 16.5 15.5 14'),
  ],
  'storage-silo': () => [
    path('M6 21.5L6 8C6 5 9 2.5 12 2.5S18 5 18 8L18 21.5'),
    path('M6 8L18 8'),
    path('M6 13L18 13'),
    path('M3 21.5L21 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'coupling-shaft': P(6, ['rattle'], rattle(ALL, [12, 12], 1)),
  'encoder-disc': P(3, ['swing'], swing(2, [12, 12], 45)),
  'proximity-sensor': P(4, ['flicker'], flicker([2, 3], [13, 12])),
  'pushbutton-station': P(3, ['press'], press(1, [12, 8], 1)),
  'cable-carrier': P(3, ['rattle'], rattle(ALL, [12.25, 12], 1)),
  'hopper-funnel': P(3, ['press'], press(2, [12, 20.5], 1)),
  'mixing-tank': P(4, ['swing'], swing(3, [12, 15.5], 15)),
  'storage-silo': P(4, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
}
