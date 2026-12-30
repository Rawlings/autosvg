// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'push-pin': 'office',
  inkwell: 'office',
  'chalk-stick': 'office',
  'whiteboard-eraser': 'office',
  'pointer-stick': 'office',
  'flip-chart': 'office',
  'cork-board': 'office',
  'name-plate': 'office',
  'business-card': 'office',
  'letter-tray': 'office',
  'manila-folder': 'office',
  'expanding-file': 'office',
  'magazine-file': 'office',
}

export const recipes: Record<string, Recipe> = {
  'push-pin': () => [
    path(
      'M14.89 4.87L19.13 9.11C20.19 10.17 18.07 12.29 16.66 10.88L13.47 14.06C14.32 16.04 14.18 18.3 12.77 19.72L4.28 11.23C5.7 9.82 7.96 9.68 9.94 10.53L13.12 7.34C11.71 5.93 13.83 3.81 14.89 4.87Z',
    ),
    path('M8.53 15.47L4.28 19.72'),
  ],
  inkwell: (p) => [
    path(
      'M7 13L16 13C18 14 18.5 15.5 18.5 18L18.5 19.5A2 2 0 0 1 16.5 21.5L6.5 21.5A2 2 0 0 1 4.5 19.5L4.5 18C4.5 15.5 5 14 7 13Z',
    ),
    pline(
      [
        [9, 13],
        [9, 10],
        [14, 10],
        [14, 13],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M11.5 10C11.5 6 15.5 2.5 20.5 2.5C20.5 7 17 9.5 13.19 8.62'),
    path('M11.5 10L17 5.5'),
  ],
  'chalk-stick': (p) => [
    poly(
      [
        [16.54, 2.43],
        [20.07, 5.96],
        [9.46, 16.57],
        [5.93, 13.04],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M14.06 4.9L17.6 8.44'),
    path('M5 20.5C7.5 18.5 9 21.5 11.5 20.5S15 19 16.5 20'),
  ],
  'whiteboard-eraser': (p) => [
    poly(
      [
        [2.45, 10.57],
        [16.3, 2.57],
        [20.55, 9.93],
        [6.7, 17.93],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M4.95 14.9L18.8 6.9'),
    path('M11 20.5L21 20.5'),
  ],
  'pointer-stick': (p) => [
    poly(
      [
        [7.84, 13.93],
        [10.32, 16.41],
        [4.66, 22.07],
        [2.18, 19.59],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9.08 15.17L18.8 5.4'),
    round(20, 4.5, 1.5, p),
  ],
  'flip-chart': (p) => [
    rect(4.5, 3, 15, 13, R(1.5, p, 6.5)),
    path('M2.5 3L21.5 3'),
    path('M8 16L5.5 21.5'),
    path('M16 16L18.5 21.5'),
    pline(
      [
        [8, 12],
        [11, 9],
        [13, 11],
        [16, 7],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
  ],
  'cork-board': (p) => [
    rect(2.5, 4, 19, 16, R(2.5, p, 8)),
    poly(
      [
        [5.65, 9.28],
        [10.62, 8.76],
        [11.35, 15.72],
        [6.38, 16.24],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [13.78, 8.25],
        [18.75, 8.78],
        [18.22, 13.75],
        [13.25, 13.22],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    dot(8.5, 7),
    dot(16, 6.5),
  ],
  'name-plate': (p) => [
    poly(
      [
        [6, 8],
        [18, 8],
        [21.5, 17],
        [2.5, 17],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8 11.5L16 11.5'),
    path('M9.5 14L14.5 14'),
  ],
  'business-card': (p) => [
    rect(2.5, 5.5, 19, 13, R(2.5, p, 6.5)),
    round(8, 10.5, 2, p),
    path('M5 15.5C5 12 11 12 11 15.5'),
    path('M14 10L18.5 10'),
    path('M14 14L17 14'),
  ],
  'letter-tray': (p) => [
    path('M3 16L8 16L9.5 18L14.5 18L16 16L21 16L21 19.5A1.5 1.5 0 0 1 19.5 21L4.5 21A1.5 1.5 0 0 1 3 19.5Z'),
    pline(
      [
        [3, 16],
        [5, 9],
        [7, 9],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [21, 16],
        [19, 9],
        [17, 9],
      ],
      [0, 0.5, 0],
      p,
    ),
    poly(
      [
        [7, 3],
        [17, 3],
        [17, 13],
        [7, 13],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9.5 6.5L14.5 6.5'),
    path('M9.5 9.5L14.5 9.5'),
  ],
  'manila-folder': (p) => [
    path('M3 19L3 6.5C3 5.5 3.5 5 4.5 5L8.5 5L9.5 7.5L19 7.5C20 7.5 20.5 8 20.5 9L20.5 11'),
    path('M3 19L6 11.5C6.2 11.1 6.5 11 7 11L21.5 11L18.5 19C18.3 19.6 17.9 20 17.3 20L4 20C3.4 20 3 19.6 3 19Z'),
    pline(
      [
        [12, 5],
        [17, 5],
        [18, 7.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'expanding-file': (p) => [
    path('M4 8.5L20 8.5L21.5 20.5L2.5 20.5Z'),
    path('M5.5 8.5L6.5 5L17.5 5L18.5 8.5'),
    pline(
      [
        [8, 5],
        [8.5, 3],
        [15.5, 3],
        [16, 5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M3.42 13L20.58 13'),
    round(12, 16.5, 1.5, p),
  ],
  'magazine-file': (p) => [
    poly(
      [
        [5, 12.5],
        [19, 6],
        [19, 21],
        [5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    pline(
      [
        [8, 11.09],
        [8, 3],
        [14, 3],
        [14, 8.35],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [14, 5],
        [17, 5],
        [17, 7],
      ],
      [0, 0.5, 0],
      p,
    ),
    round(12, 16.5, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'push-pin': P(2, ['press'], lift(ALL, [11.85, 12.15], 0.8)),
  inkwell: P(4, ['write'], swing([2, 3], [11.5, 10], 8)),
  'chalk-stick': P(3, ['write'], lift([0, 1], [13, 9.5], 1)),
  'whiteboard-eraser': P(3, ['wipe'], lift([0, 1], [11.5, 10.25], 1)),
  'pointer-stick': P(3, ['point'], lift(ALL, [12.15, 12.22], 1)),
  'flip-chart': P(5, ['flip'], pop(4, [12, 9.5], 0.12)),
  'cork-board': P(5, ['flutter'], swing(1, [8.5, 9], 6), swing(2, [16, 8.5], -6)),
  'name-plate': P(3, ['press'], press(ALL, [12, 17], 0.8)),
  'business-card': P(5, ['flip'], pop(ALL, [12, 12], 0.1)),
  'letter-tray': P(6, ['slide'], lift([3, 4, 5], [12, 3], -1.5)),
  'manila-folder': P(3, ['open'], swing(1, [3, 19], 4)),
  'expanding-file': P(5, ['expand'], pop(ALL, [12, 20.5], 0.1)),
  'magazine-file': P(4, ['slide'], lift([1, 2], [12.5, 3], -1)),
}
