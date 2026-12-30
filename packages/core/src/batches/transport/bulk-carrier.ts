// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bulk-carrier': 'transport',
  'car-ferry': 'transport',
  hovercraft: 'transport',
  hydrofoil: 'transport',
  'fishing-trawler': 'transport',
  lifeboat: 'transport',
  fireboat: 'transport',
  'pilot-boat': 'transport',
  barge: 'transport',
  houseboat: 'transport',
}

export const recipes: Record<string, Recipe> = {
  'bulk-carrier': (p) => [
    path('M2.5 13.5L21.5 13.5L19.5 19.5L5 19.5Z'),
    pline(
      [
        [3.5, 13.5],
        [3.5, 5],
        [7.5, 5],
        [7.5, 13.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    rect(9.5, 10.5, 4.5, 3, R(0.5, p, 1.5)),
    rect(16, 10.5, 4.5, 3, R(0.5, p, 1.5)),
    path('M3.5 8.5L7.5 8.5'),
  ],
  'car-ferry': (p) => [
    path('M2.5 13L21.5 13L19.5 18L4.5 18Z'),
    path('M5.5 10L5.5 8L8 7.5L10.5 4L14.5 4L17 7.5L19 8L19 10Z'),
    round(8.5, 10.5, 1.5, p),
    round(16, 10.5, 1.5, p),
    path('M2.5 20.5L21.5 20.5'),
  ],
  hovercraft: (p) => [
    rect(2.5, 15, 19, 5.5, R(2.75, p, 2.75)),
    pline(
      [
        [9, 15],
        [11, 9],
        [17, 9],
        [20.23, 15.43],
      ],
      [0, 1, 1, 0],
      p,
    ),
    rect(3.5, 4, 3.5, 9, R(1.75, p, 1.75)),
    path('M5.25 13L5.25 15'),
    path('M13.5 9L13.5 15'),
  ],
  hydrofoil: () => [
    path('M2.5 6L15.5 6C17.5 6 19.5 7 21.5 9L19.5 12L5 12Z'),
    path('M7 12L7 18.5'),
    path('M16 12L16 18.5'),
    path('M4.5 18.5L9.5 18.5'),
    path('M13.5 18.5L18.5 18.5'),
    path(
      'M9.5 15.5C10.3 14.9 11.2 14.9 12 15.5S13.7 16.1 14.5 15.5M2.5 15.5C3.3 14.9 4.2 14.9 5 15.5M19 15.5C19.8 14.9 20.7 14.9 21.5 15.5',
    ),
  ],
  'fishing-trawler': (p) => [
    path('M2.5 14L18.5 14L16.5 20L5 20Z'),
    rect(4, 9, 6, 5, R(0.8, p, 2.5)),
    pline(
      [
        [12.5, 14],
        [12.5, 3],
        [20, 7],
      ],
      [0, 1, 0],
      p,
    ),
    path('M20 7L20 10L18.5 14.5C19 16 21 16 21.5 14.5L20 10'),
  ],
  lifeboat: () => [
    path('M2.5 12.5L21.5 12.5C20.5 16.5 18.5 19 16.5 19L7.5 19C5.5 19 3.5 16.5 2.5 12.5Z'),
    path('M5 12.5C5.5 8 8.5 5.5 12 5.5S18.5 8 19 12.5'),
    path('M12 7.5L12 10.5'),
    path('M10.5 9L13.5 9'),
  ],
  fireboat: (p) => [
    path('M2.5 15L21.5 15L19 20L5 20Z'),
    rect(8.5, 11.5, 7, 3.5, R(1, p, 1.75)),
    path('M12 11.5L12 8.5'),
    path('M12 8.5C10.5 3 5 2.5 3 8'),
    path('M12 8.5C13.5 3 19 2.5 21 8'),
  ],
  'pilot-boat': (p) => [
    path('M2.5 16L21.5 16C20 19 18.5 20.5 17 20.5L5 20.5Z'),
    pline(
      [
        [6, 16],
        [7.5, 11.5],
        [15, 11.5],
        [17, 16],
      ],
      [0, 0.8, 0.8, 0],
      p,
    ),
    rect(11, 4, 7, 5, R(0.5, p, 2.5)),
    path('M14.5 4L14.5 9'),
    path('M11 4.15L11 11.5'),
  ],
  barge: (p) => [
    path('M2.5 10L21.5 10L21.5 12.5L19 16L5 16L2.5 12.5Z'),
    pline(
      [
        [4, 10],
        [7.5, 5],
        [9.5, 7],
        [12, 4],
        [15, 10],
      ],
      [0, 0.8, 0.8, 0.8, 0],
      p,
    ),
    rect(16.5, 4.5, 3.5, 5.5, R(0.5, p, 1.75)),
    path('M2.5 18.5C4.1 17.6 5.7 17.6 7.3 18.5S10.4 19.4 12 18.5S15.2 17.6 16.8 18.5S19.9 19.4 21.5 18.5'),
  ],
  houseboat: (p) => [
    path('M2.5 13L21.5 13L19.5 17L4.5 17Z'),
    pline(
      [
        [6, 13],
        [6, 7.5],
        [12, 2.5],
        [18, 7.5],
        [18, 13],
      ],
      [0, 0.8, 0.8, 0.8, 0],
      p,
    ),
    rect(10, 8.5, 4, 4.5, R(0.5, p, 2)),
    path('M2.5 20C4.1 18.7 5.7 18.7 7.3 20S10.4 21.3 12 20S15.2 18.7 16.8 20S19.9 21.3 21.5 20'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bulk-carrier': P(5, ['cruise'], rattle(ALL, [12, 19.5], 0.8)),
  'car-ferry': P(5, ['cruise'], rattle(ALL, [12, 20.5], 0.8)),
  hovercraft: P(5, ['hover'], lift(ALL, [12, 12.25], 1)),
  hydrofoil: P(6, ['skim'], lift(0, [12, 9], 1)),
  'fishing-trawler': P(4, ['bob'], swing(3, [20, 7], 10)),
  lifeboat: P(4, ['bob'], swing(ALL, [12, 19], 5)),
  fireboat: P(5, ['spray'], pop([3, 4], [12, 8.5], 0.1)),
  'pilot-boat': P(5, ['bob'], swing(ALL, [12, 20.5], 5)),
  barge: P(4, ['drift'], rattle([0, 1, 2], [12, 16], 0.8)),
  houseboat: P(4, ['drift'], rattle([0, 1, 2], [12, 17], 0.8)),
}
