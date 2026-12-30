// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  squeegee: 'design',
  'screen-frame': 'design',
  brayer: 'design',
  'ink-tube': 'design',
  'ink-cartridge': 'design',
  'toner-cartridge': 'design',
  'ink-tin': 'design',
  'ink-knife': 'design',
  'type-sorts': 'design',
}

export const recipes: Record<string, Recipe> = {
  squeegee: (p) => [
    rect(3, 3, 18, 4, R(1.5, p, 2)),
    poly(
      [
        [8.5, 7],
        [15.5, 7],
        [13.8, 11],
        [10.2, 11],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(10, 11, 3.5, 10.5, R(1.75, p, 1.75)),
  ],
  'screen-frame': (p) => [
    rect(3, 3, 18, 18, R(2.5, p, 9)),
    rect(6, 6, 12, 12, R(1, p, 6)),
    path('M8 14.5L16 14.5'),
    rect(10.5, 10, 3, 4.5, R(1.5, p, 1.5)),
  ],
  brayer: (p) => [
    rect(6.5, 3, 11, 7.5, R(2, p, 3.75)),
    pline(
      [
        [6.5, 6.75],
        [3.5, 6.75],
        [3.5, 11.5],
        [12, 14],
        [20.5, 11.5],
        [20.5, 6.75],
        [17.5, 6.75],
      ],
      [0, 1, 1, 1, 1, 1, 0],
      p,
    ),
    rect(10.5, 14, 3.5, 7.5, R(1.75, p, 1.75)),
  ],
  'ink-tube': (p) => [
    rect(10, 2.5, 4, 3, R(0.5, p, 1.5)),
    poly(
      [
        [10.5, 5.5],
        [13.5, 5.5],
        [16, 8.5],
        [17, 19],
        [7, 19],
        [8, 8.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(6, 19, 12, 2.5, R(0.5, p, 1.25)),
    path('M12 10.5C13.2 12.1 14 13.2 14 14.2A2 2 0 0 1 10 14.2C10 13.2 10.8 12.1 12 10.5Z'),
  ],
  'ink-cartridge': (p) => [
    poly(
      [
        [5, 8],
        [8, 8],
        [8, 3],
        [16, 3],
        [16, 8],
        [19, 8],
        [19, 18],
        [15, 18],
        [15, 21],
        [9, 21],
        [9, 18],
        [5, 18],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M12 9.5C13.2 11.1 14.2 12.4 14.2 13.5A2.2 2.2 0 0 1 9.8 13.5C9.8 12.4 10.8 11.1 12 9.5Z'),
  ],
  'toner-cartridge': (p) => [
    poly(
      [
        [2.5, 9.5],
        [5, 9.5],
        [5, 6.5],
        [19, 6.5],
        [19, 9.5],
        [21.5, 9.5],
        [21.5, 15],
        [19, 15],
        [19, 18],
        [5, 18],
        [5, 15],
        [2.5, 15],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M7 14.5L17 14.5'),
    path('M12 8.2C12.8 9.2 13.4 10 13.4 10.7A1.4 1.4 0 0 1 10.6 10.7C10.6 10 11.2 9.2 12 8.2Z'),
  ],
  'ink-tin': () => [
    path('M3.5 8C3.5 2 20.5 2 20.5 8L20.5 16C20.5 22 3.5 22 3.5 16Z'),
    path('M3.5 8C3.5 13.5 20.5 13.5 20.5 8'),
    path('M12 13.5C12.8 14.5 13.3 15.2 13.3 15.9A1.3 1.3 0 0 1 10.7 15.9C10.7 15.2 11.2 14.5 12 13.5Z'),
  ],
  'ink-knife': (p) => [
    poly(
      [
        [1.93, 19.34],
        [8.3, 12.97],
        [11.13, 15.8],
        [4.76, 22.17],
      ],
      [1.9, 1.9, 1.9, 1.9],
      p,
    ),
    path('M9.5 14.6L15.5 5.1C16.8 2.9 18.5 2.3 19.8 3.6S20.3 6.2 18.5 8L11 16.1Z'),
    pline(
      [
        [13, 21],
        [16, 19.5],
        [18, 21],
        [21, 19.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'type-sorts': (p) => [
    rect(4, 8, 11, 13, R(1, p, 5.5)),
    poly(
      [
        [4, 8],
        [9, 3],
        [20, 3],
        [15, 8],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [15, 8],
        [20, 3],
        [20, 16],
        [15, 21],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [7, 17.5],
        [9.5, 11.5],
        [12, 17.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M7.86 15.5L11.14 15.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  squeegee: P(3, ['wipe'], rattle(ALL, [12, 12.25], 1.2)),
  'screen-frame': P(4, ['pull'], lift([2, 3], [12, 14.5], 1.2)),
  brayer: P(3, ['roll'], rattle(ALL, [12, 12.25], 1.2)),
  'ink-tube': P(4, ['squeeze'], press([0, 3], [12, 2.5], 0.9)),
  'ink-cartridge': P(2, ['drip'], press(1, [12, 9.5], 1)),
  'toner-cartridge': P(3, ['slot'], rattle(ALL, [12, 12.25], 1.2)),
  'ink-tin': P(3, ['pop'], pop(ALL, [12, 20.5], 0.1)),
  'ink-knife': P(3, ['spread'], swing([0, 1], [6.6, 17.5], 6)),
  'type-sorts': P(5, ['stamp'], press(ALL, [12, 21], 1)),
}
