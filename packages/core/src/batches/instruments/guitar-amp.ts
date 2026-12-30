// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'guitar-amp': 'instruments',
  'guitar-capo': 'instruments',
  'violin-case': 'instruments',
  'guitar-case': 'instruments',
  'tuning-peg': 'instruments',
  'drum-machine': 'instruments',
  groovebox: 'instruments',
}

export const recipes: Record<string, Recipe> = {
  'guitar-amp': (p) => [
    rect(3.5, 6, 17, 15, R(2.5, p, 7.5)),
    path('M8.5 6V4.5c0-.8.7-1.5 1.5-1.5h4c.8 0 1.5.7 1.5 1.5V6'),
    path('M3.5 10.5L20.5 10.5'),
    round(12, 16, 3, p),
    path('M7 8.25h.01M10.33 8.25h.01M13.66 8.25h.01M17 8.25h.01'),
  ],
  'guitar-capo': (p) => [
    path('M6 2.5L6 9'),
    path('M11 2.5L11 9'),
    path('M16 2.5L16 9'),
    path('M6 14v7.5M11 14v7.5M16 14v7.5M6 18h10'),
    rect(3, 9, 16, 5, R(2.5, p, 2.5)),
    path('M19 11.5c2 .5 2.5 2 2.5 4V19'),
  ],
  'violin-case': () => [
    path(
      'M2.5 13c0-3.5 2-5.5 5-5.5 2.7 0 4 2 6.5 2.2l5 .3c1.7.2 2.5 1.3 2.5 3s-.8 2.8-2.5 3l-5 .3c-2.5.2-3.8 2.2-6.5 2.2-3 0-5-2-5-5.5z',
    ),
    path('M9 7.74L9 6.5C9 5.7 9.7 5 10.5 5L13.5 5C14.3 5 15 5.7 15 6.5L15 9.8'),
    path('M2.5 13L21.5 13'),
    path('M7.5 13L7.5 15'),
    path('M16 13L16 15'),
  ],
  'guitar-case': () => [
    path(
      'M9.5 4C9.5 3 10.2 2.5 11 2.5s1.5.5 1.5 1.5v4.5c1.8 0 3.5 1 3.5 3 0 1-.7 1.5-.7 2.5S18 15 18 17c0 3-3 4.5-7 4.5S4 20 4 17c0-2 2.7-2 2.7-3S6 12.5 6 11.5c0-2 1.7-3 3.5-3z',
    ),
    path(
      'M16 11.5L17.5 11.5C18.5 11.5 19 12.2 19 13L19 14C19 14.8 18.3 15.5 17.3 15.5C16.6 15.5 15.9 15.3 15.64 14.55',
    ),
    path('M9.5 17L12.5 17'),
  ],
  'tuning-peg': (p) => [
    rect(4.5, 9, 8, 8, R(2, p, 4)),
    rect(7, 2.5, 3, 6.5, R(1, p, 1.5)),
    path('M12.5 13L15 13'),
    path('M17 8.5C18.5 8.5 19.5 10.5 19.5 13S18.5 17.5 17 17.5S15 15.5 15 13S15.5 8.5 17 8.5Z'),
    path('M8.5 17L8.5 21.5'),
    dot(8.5, 13),
  ],
  'drum-machine': (p) => [
    rect(2.5, 5, 19, 14, R(2.5, p, 7)),
    round(8, 9.5, 2, p),
    round(16, 9.5, 2, p),
    rect(5.5, 13.5, 3, 2.5, R(0.5, p, 1.25)),
    rect(10.5, 13.5, 3, 2.5, R(0.5, p, 1.25)),
    rect(15.5, 13.5, 3, 2.5, R(0.5, p, 1.25)),
  ],
  groovebox: (p) => [
    rect(3.5, 2.5, 17, 19, R(2.5, p, 8.5)),
    rect(6.5, 5.5, 6.5, 4, R(1, p, 2)),
    round(16.5, 7.5, 1.5, p),
    path('M7 12.5h3.5v3H7zM13.5 12.5H17v3h-3.5zM7 17.5h3.5v1.5H7zM13.5 17.5H17v1.5h-3.5z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'guitar-amp': P(5, ['boil'], pop(3, [12, 16], 0.12)),
  'guitar-capo': P(6, ['press'], press([4, 5], [12.25, 14], 0.8)),
  'violin-case': P(5, ['lift'], lift(ALL, [12, 18.5], 1)),
  'guitar-case': P(3, ['rattle'], swing(ALL, [11.5, 2.5], 6)),
  'tuning-peg': P(
    6,
    ['swing'],
    on(3, [15, 13], pulse(1, { t: 0, w: 0.6, v: 0.5 })),
    on(1, [8.5, 9], pulse(1, { t: 0.3, w: 0.7, r: 10 })),
  ),
  'drum-machine': P(6, ['bounce'], ...stagger([3, 4, 5], { x: 0, y: 1 })),
  groovebox: P(4, ['press'], pop(3, [12, 15.75], 0.08), pop(2, [16.5, 7.5], 0.2)),
}
