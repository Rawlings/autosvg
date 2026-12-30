// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'control-panel': 'tools',
  'emergency-stop': 'tools',
  'warning-light': 'tools',
  toolbox: 'tools',
  'ear-muffs': 'tools',
  respirator: 'tools',
  'steel-toe-boot': 'tools',
  'fire-blanket': 'tools',
  'eyewash-station': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'control-panel': (p) => [
    rect(3, 4, 18, 16, R(2.5, p, 8)),
    round(8, 9, 2, p),
    round(16, 9, 2, p),
    path('M7 16L7 13.5'),
    path('M12 16L12 13.5'),
    path('M17 16L17 13.5'),
  ],
  'emergency-stop': (p) => [
    path('M6 10c0-4 2.5-6 6-6s6 2 6 6z'),
    rect(9, 10, 6, 4, R(0.5, p, 2)),
    rect(4, 14, 16, 6.5, R(2, p, 3.25)),
  ],
  'warning-light': (p) => [
    path('M7 18v-6a5 5 0 0 1 10 0v6'),
    rect(5, 18, 14, 3, R(1, p, 1.5)),
    path('M12 3L12 4.5'),
    path('M4 7L5.5 8'),
    path('M20 7L18.5 8'),
    path('M12 11L12 15'),
  ],
  toolbox: (p) => [
    poly(
      [
        [3, 10],
        [21, 10],
        [21, 20],
        [3, 20],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M7 10L7 6.5C7 5 8 4 9.5 4L14.5 4C16 4 17 5 17 6.5L17 10'),
    path('M3 14L21 14'),
    path('M8 12.5L8 15.5'),
    path('M16 12.5L16 15.5'),
  ],
  'ear-muffs': (p) => [
    path('M5.5 11L5.5 9.5A6.5 6.5 0 0 1 18.5 9.5L18.5 11'),
    rect(2.5, 11, 6.5, 10, R(2.5, p, 3.25)),
    rect(15, 11, 6.5, 10, R(2.5, p, 3.25)),
    path('M5.75 14L5.75 18'),
    path('M18.25 14L18.25 18'),
  ],
  respirator: (p) => [
    path('M12 5C15 5 18 9.5 18 14.5C18 18 15 20 12 20S6 18 6 14.5C6 9.5 9 5 12 5Z'),
    path('M6.2 12.5A3 3 0 1 0 7.39 18.1'),
    path('M17.8 12.5A3 3 0 1 1 16.61 18.1'),
    rect(9.5, 12, 5, 4, R(1.5, p, 2)),
    path('M8.09 7.56L4 4.5'),
    path('M15.91 7.56L20 4.5'),
  ],
  'steel-toe-boot': () => [
    path('M4.5 3.5L11.5 3.5L11.5 11.5C11.5 13 12.5 13.7 14.5 14.3C17.5 15.1 19.5 16 19.5 18.5L19.5 20.5L4.5 20.5Z'),
    path('M4.5 17.5L19.38 17.5'),
    path('M14.55 14.31C13.5 15 12.7 16.2 12.5 17.5'),
    path('M7.5 7.5L11.5 7.5'),
  ],
  'fire-blanket': (p) => [
    rect(4, 3, 16, 14, R(2, p, 7)),
    path(
      'M12 6C12 8 15.5 8.8 15.5 11.5A3.5 3.5 0 0 1 8.5 11.5C8.5 10.3 9.2 9.5 10 8.8C10 9.8 10.4 10.3 11 10.5C10.5 9 11 7.5 12 6Z',
    ),
    path('M8 17L8 21'),
    path('M16 17L16 21'),
  ],
  'eyewash-station': (p) => [
    path('M4 6.5C6 3.8 8.8 2.5 12 2.5s6 1.3 8 4c-2 2.7-4.8 4-8 4s-6-1.3-8-4z'),
    round(12, 6.5, 1.5, p),
    path('M8 16.5c0-1.8.6-3.3 2.5-4M16 16.5c0-1.8-.6-3.3-2.5-4'),
    path('M3 16.5h18c-.5 3-4 5-9 5s-8.5-2-9-5z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'control-panel': P(6, ['press'], press([3, 4, 5], [12, 16], 1)),
  'emergency-stop': P(3, ['press'], press([0, 1], [12, 14], 1.5)),
  'warning-light': P(6, ['flicker'], flicker([2, 3, 4], [12, 12])),
  toolbox: P(5, ['lift'], lift(ALL, [12, 20], 1)),
  'ear-muffs': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  respirator: P(6, ['pop'], pop(ALL, [12, 12.25], 0.06)),
  'steel-toe-boot': P(4, ['lift'], lift(ALL, [12, 20.5], 1.2)),
  'fire-blanket': P(4, ['lift'], lift([2, 3], [12, 17], 1.5)),
  'eyewash-station': P(4, ['press'], press(2, [12, 16.5], 1)),
}
