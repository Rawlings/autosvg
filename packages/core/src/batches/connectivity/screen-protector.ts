// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'screen-protector': 'connectivity',
  'phone-stand': 'connectivity',
  'car-phone-mount': 'connectivity',
  'answering-machine': 'connectivity',
  'telegraph-key': 'connectivity',
  'morse-code': 'connectivity',
  'semaphore-flags': 'connectivity',
  'carrier-pigeon': 'connectivity',
  'message-bottle': 'connectivity',
  'cherry-picker-truck': 'connectivity',
}

export const recipes: Record<string, Recipe> = {
  'screen-protector': (p) => [
    rect(6, 2.5, 12, 19, R(3, p, 6)),
    path('M18 14h-3a1.5 1.5 0 0 0-1.5 1.5v6'),
    path('M9 10L13 6'),
    path('M9 14L11 12'),
  ],
  'phone-stand': (p) => [
    poly(
      [
        [11.86, 2.86],
        [15.48, 4.55],
        [9.14, 18.14],
        [5.52, 16.45],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M3.5 17L5.5 20.5H20'),
    path('M11.72 12.6L16.5 20.5'),
  ],
  'car-phone-mount': (p) => [
    rect(7.5, 2.5, 9, 13.5, R(2, p, 4.5)),
    path('M7.5 7.5H5v5h2.5'),
    path('M16.5 7.5H19v5h-2.5'),
    path('M12 16L12 18.5'),
    path('M7.5 21.5c0-4 9-4 9 0z'),
  ],
  'answering-machine': (p) => [
    rect(2.5, 4.5, 19, 15, R(3, p, 7.5)),
    round(8, 10, 2.5, p),
    round(16, 10, 2.5, p),
    path('M8 12.5L16 12.5'),
    path('M7 16L9.5 16'),
    path('M14.5 16L17 16'),
  ],
  'telegraph-key': (p) => [
    rect(2.5, 16, 19, 3.5, R(1.5, p, 1.75)),
    path('M3.5 11L21 11'),
    path('M3 8C3 4 10 4 10 8Z'),
    path('M6.5 8L6.5 11'),
    rect(14, 11, 3, 5, R(0.5, p, 1.5)),
    path('M19 11L19 7.5'),
  ],
  'morse-code': () => [dot(5, 8), dot(9, 8), path('M13 8L19.5 8'), path('M4.5 16L11 16'), dot(15, 16), dot(19, 16)],
  'semaphore-flags': (p) => [
    poly(
      [
        [9.5, 3.5],
        [11, 10],
        [4.5, 11.5],
        [3, 5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [14.5, 3.5],
        [13, 10],
        [19.5, 11.5],
        [21, 5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M4.72 11.15L9.28 3.85'),
    path('M19.28 11.15L14.72 3.85'),
    path('M10.65 9.78L13.5 21'),
    path('M13.35 9.78L10.5 21'),
  ],
  'carrier-pigeon': (p) => [
    path(
      'M12 7C12 3 17.5 2.5 18 6.5C18.2 8 18.7 8.8 19.3 9.3L21.5 11L18.5 12C17.5 14.5 16.2 15.5 14 15.5C10.5 15.5 9.5 11.5 12 7Z',
    ),
    path('M12 7L5 8.5'),
    dot(15, 6.5),
    rect(2.5, 8.5, 5.5, 5, R(1, p, 2.5)),
    path('M2.79 8.79L5.25 11L7.71 8.79'),
    path('M13.5 15.5L13.5 20M16.5 15L16.5 20'),
  ],
  'message-bottle': (p) => [
    path(
      'M17.8 3.37L20.63 6.2L17.1 9.73C16.04 10.79 17.8 13.27 15.68 15.39L11.09 19.99A2.5 2.5 45 0 1 7.55 19.99L4.01 16.45A2.5 2.5 45 0 1 4.01 12.91L8.61 8.32C10.73 6.2 13.21 7.96 14.27 6.9Z',
    ),
    poly(
      [
        [11.44, 9.73],
        [14.27, 12.56],
        [9.32, 17.51],
        [6.49, 14.68],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M8.96 12.21L11.79 15.04'),
    path('M15.68 5.49L18.51 8.32'),
  ],
  'cherry-picker-truck': (p) => [
    pline(
      [
        [4.5, 19],
        [2.5, 19],
        [2.5, 13.5],
        [4.5, 10],
        [8.5, 10],
        [8.5, 19],
        [15.5, 19],
      ],
      [0, 1, 1, 1, 1, 1, 0],
      p,
    ),
    pline(
      [
        [8.5, 15],
        [21.5, 15],
        [21.5, 19],
        [19.5, 19],
      ],
      [0, 1, 1, 0],
      p,
    ),
    round(6.5, 19, 2, p),
    round(17.5, 19, 2, p),
    pline(
      [
        [18, 15],
        [20, 9.5],
        [10.5, 5.5],
      ],
      [0, 1, 0],
      p,
    ),
    rect(5.5, 3, 5, 4.5, R(1, p, 2.25)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'screen-protector': P(4, ['lift'], lift(1, [18, 21.5], 1)),
  'phone-stand': P(3, ['rock'], swing(0, [7, 18], -5)),
  'car-phone-mount': P(5, ['press'], press(1, [5, 10], -1), press(2, [19, 10], -1)),
  'answering-machine': P(6, ['rattle'], rattle(ALL, [12, 12], 1)),
  'telegraph-key': P(6, ['tap'], swing([1, 2, 3, 5], [15.5, 11], -5)),
  'morse-code': P(6, ['blink'], ...stagger([0, 1, 2], { x: 1, y: 0 })),
  'semaphore-flags': P(6, ['wave'], swing([0, 2, 4], [13.5, 21], -8), swing([1, 3, 5], [10.5, 21], 8)),
  'carrier-pigeon': P(6, ['bob'], lift(ALL, [12, 20], 1)),
  'message-bottle': P(4, ['rock'], swing(ALL, [11.95, 20.72], 8)),
  'cherry-picker-truck': P(6, ['lift'], lift([4, 5], [18, 15], 1)),
}
