// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, on, P, type PoseSpec, press, ramp, rattle, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'gas-lamp': 'tools',
  'gas-canister': 'tools',
  'grill-grate': 'tools',
  'roasting-stick': 'tools',
  'marshmallow-stick': 'tools',
  smores: 'tools',
  'fire-ring': 'tools',
  kindling: 'tools',
  'mosquito-net': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'gas-lamp': (p) => [
    path('M9 4.5A3 2 0 0 1 15 4.5'),
    poly(
      [
        [6.5, 8.5],
        [9, 6],
        [15, 6],
        [17.5, 8.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M8 8.5C7 10.5 7 15 8 17L16 17C17 15 17 10.5 16 8.5'),
    path('M12 10.3C12 10.3 10.5 12.2 10.5 13A1.5 1.5 0 0 0 13.5 13C13.5 12.2 12 10.3 12 10.3Z'),
    rect(6, 17, 12, 4, R(1.5, p, 2)),
  ],
  'gas-canister': (p) => [
    path('M7 11a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z'),
    rect(10, 4, 4, 4, R(0.5, p, 2)),
    path('M8.5 4L15.5 4'),
    path('M7 13L17 13'),
    path('M7 17L17 17'),
  ],
  'grill-grate': (p) => [
    poly(
      [
        [6, 3.5],
        [18, 3.5],
        [21, 11],
        [3, 11],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M10 3.5L9 11'),
    path('M14 3.5L15 11'),
    path(
      'M12 14C12 14 15.5 16 15.5 18.2A3.5 3 0 0 1 8.5 18.2C8.5 17 9.5 16 10 15.8C10.5 17 11.5 17 11.5 17C11 16 11.5 15 12 14Z',
    ),
  ],
  'roasting-stick': (p) => [
    path('M18 2.5L12.8 7.7C11.8 8.7 11.8 9.7 12.8 10.7C13.8 11.7 14.8 11.7 15.8 10.7L21 5.5'),
    path('M7.5 16L12.8 10.7'),
    path('M2.77 20.62L7.5 16'),
    poly(
      [
        [2.03, 19.97],
        [6.63, 15.38],
        [8.75, 17.5],
        [4.15, 22.09],
      ],
      [1.4, 1.4, 1.4, 1.4],
      p,
    ),
  ],
  'marshmallow-stick': (p) => [
    poly(
      [
        [8.37, 8.78],
        [14.03, 3.12],
        [18.63, 7.72],
        [12.97, 13.38],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M3 15.5L10.67 11.08'),
    path('M16.33 5.42L19 3'),
    path(
      'M16 13.5C16 13.5 20 15.5 20 18A4 3.5 0 0 1 12 18C12 16.5 13 16 14 15.5C14 16.5 15 17 15.5 17C15 15.5 15.5 14.5 16 13.5Z',
    ),
  ],
  smores: (p) => [
    rect(4, 3.5, 16, 4.5, R(1, p, 2.25)),
    path('M6.5 8C3.5 8 3.5 14 6.5 14L17.5 14C20.5 14 20.5 8 17.5 8'),
    rect(4, 14, 16, 3, R(0.5, p, 1.5)),
    rect(4, 17, 16, 4.5, R(1, p, 2.25)),
    dot(9, 6),
    dot(12, 6),
    dot(15, 6),
  ],
  'fire-ring': (p) => [
    path(
      'M12 3.5C12.5 6.5 17 8.5 17 11.5C17 13.8 15 15 12 15S7 13.8 7 11.5C7 10 8 9 9 8C9 9.5 10 10.5 11 10.5C10.5 8 11 5.5 12 3.5Z',
    ),
    round(4.5, 16.5, 2, p),
    round(9, 19, 2, p),
    round(15, 19, 2, p),
    round(19.5, 16.5, 2, p),
  ],
  kindling: () => [
    path('M3 21L14.5 3.5'),
    path('M21 21L9.5 3.5'),
    path('M12 13.5C12 13.5 15 16 15 18A3 3 0 0 1 9 18C9 16 12 13.5 12 13.5Z'),
  ],
  'mosquito-net': () => [
    path('M12 2.5L12 5'),
    path('M12 5C8 5 6 12 3.5 20.5L20.5 20.5C18 12 16 5 12 5Z'),
    path('M12 5C10 10 9 15 9 20.5'),
    path('M12 5C14 10 15 15 15 20.5'),
    path('M5.58 14L18.42 14'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'gas-lamp': withStates(P(5, ['flicker', 'off'], flicker(3, [12, 14.5]), on(3, ramp(2, { a: -1 }))), ['off']),
  'gas-canister': P(5, ['hiss'], rattle(ALL, [12, 21], 0.8)),
  'grill-grate': P(4, ['sizzle'], flicker(3, [12, 21.2])),
  'roasting-stick': P(4, ['turn'], swing(ALL, [2.61, 21.51], 6)),
  'marshmallow-stick': P(4, ['toast'], flicker(3, [16, 21.5])),
  smores: P(7, ['squish'], press([0, 4, 5, 6], [12, 5.75], 1)),
  'fire-ring': P(5, ['flicker'], flicker(0, [12, 15])),
  kindling: P(3, ['crackle'], flicker(2, [12, 21])),
  'mosquito-net': P(5, ['sway'], swing(ALL, [12, 2.5], 5)),
}
