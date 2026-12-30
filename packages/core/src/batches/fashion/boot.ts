// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  boot: 'fashion',
  'high-heel': 'fashion',
  'flip-flop': 'fashion',
  loafer: 'fashion',
  'baseball-cap': 'fashion',
  beanie: 'fashion',
  fedora: 'fashion',
  'sun-hat': 'fashion',
  helmet: 'fashion',
}

export const recipes: Record<string, Recipe> = {
  boot: () => [
    path('M5 3L12 3L12 12C12 14 13.5 14.5 15.5 15S19 16.5 19 18L19 19L5 19Z'),
    path('M5 19L5 21L8 21L8 19'),
    path('M5 6.5L12 6.5'),
  ],
  'high-heel': () => [
    path(
      'M3 6C5 10 9 13 13 14C15 14.5 16 14 17 13C19 14 21 16 21 18L15 18C13 18 11 16 9 15C7.5 14.3 6 14 5 14L5 18L3 18Z',
    ),
  ],
  'flip-flop': () => [
    path(
      'M12 2.5C16.5 2.5 18 5.5 18 9C18 12 16.5 14 16.5 17C16.5 20 14.5 21.5 12 21.5S7.5 20 7.5 17C7.5 14 6 12 6 9C6 5.5 7.5 2.5 12 2.5Z',
    ),
    path('M8 13.5C8 10 10 8 12 7C14 8 16 10 16 13.5'),
    dot(12, 7),
  ],
  loafer: () => [
    path('M3 8C6 9.5 8 9 10 7L14 10C17 11 21 11 21 14.5L21 15L3 15Z'),
    path('M10 7C9.5 10 11 11.5 14 10'),
    path('M3 15L3 17L8 17L8 15'),
  ],
  'baseball-cap': () => [
    path('M3 16.5C3 10.5 6.5 6.5 11 6.5S18 10.5 18 15.5L18 16.5Z'),
    path('M18 15.5C20 16 21 17 21 18.5C17 17 12 16.5 8 16.5'),
    dot(11, 6.5),
    path('M11 6.5L11 8.5'),
  ],
  beanie: (p) => [
    path('M5 17L5 14C5 9.5 8 7 12 7S19 9.5 19 14L19 17'),
    rect(4, 17, 16, 4.5, R(1.5, p, 2.25)),
    round(12, 5, 2, p),
    path('M9 17L9 21.5'),
    path('M15 17L15 21.5'),
  ],
  fedora: () => [
    path('M6 15L7.5 6.5C8 4.5 10 5 12 6C14 5 16 4.5 16.5 6.5L18 15'),
    path('M6.51 12C10 13.5 14 13.5 17.49 12'),
    path('M6 15C4 15.5 2.5 16.5 2.5 17.5C2.5 20.5 21.5 20.5 21.5 17.5C21.5 16.5 20 15.5 18 15C14 16.5 10 16.5 6 15Z'),
  ],
  'sun-hat': () => [
    path('M7 13C7 3 17 3 17 13'),
    path('M7.23 10.5C10 11.5 14 11.5 16.77 10.5'),
    path('M7 13C4 13.5 2.5 15 2.5 16C2.5 20 21.5 20 21.5 16C21.5 15 20 13.5 17 13C14 14 10 14 7 13Z'),
  ],
  helmet: (p) => [
    path('M4 17L4 13C4 8 7.5 4.5 12.5 4.5S21 8 21 13L21 14L13 14L13 17C13 18 12 19 11 19L6 19C5 19 4 18 4 17Z'),
    pline(
      [
        [13, 14],
        [13, 11],
        [20.79, 11],
      ],
      [0, 1, 0],
      p,
    ),
    dot(8.5, 14),
  ],
}

export const poses: Record<string, PoseSpec> = {
  boot: P(3, ['lift'], lift(ALL, [12, 21], 1.5)),
  'high-heel': P(1, ['lift'], lift(ALL, [12, 18], 1.5)),
  'flip-flop': P(3, ['swing'], swing(ALL, [12, 12], 8)),
  loafer: P(3, ['lift'], lift(ALL, [12, 17], 1.5)),
  'baseball-cap': P(4, ['lift'], lift(ALL, [12, 18.5], 1.5)),
  beanie: P(5, ['pop'], pop(ALL, [12, 21.5], 0.1)),
  fedora: P(3, ['lift'], lift(ALL, [12, 19.75], 1.5)),
  'sun-hat': P(3, ['lift'], lift(ALL, [12, 19], 1.5)),
  helmet: P(3, ['rattle'], rattle(ALL, [12.5, 19], 1)),
}
