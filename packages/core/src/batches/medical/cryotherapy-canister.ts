// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cryotherapy-canister': 'medical',
  'ring-curette': 'medical',
  'laser-handpiece': 'medical',
  'phototherapy-panel': 'medical',
  wart: 'medical',
  'blister-finger': 'medical',
  'rash-arm': 'medical',
  'acne-face': 'medical',
  'sweat-gland': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'cryotherapy-canister': (p) => [
    rect(3, 9.5, 10, 11, R(3, p, 5)),
    rect(5.5, 6, 5, 3.5, R(1, p, 1.75)),
    pline(
      [
        [8, 6],
        [8, 3.5],
        [15.5, 3.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M5.5 7.5L3 3.5'),
    path('M18 3.5L21 3.5M17.5 6L20 8'),
  ],
  'ring-curette': (p) => [
    round(17.5, 6.5, 3, p),
    path('M12.77 11.23L15.4 8.6'),
    poly(
      [
        [3.52, 17.55],
        [11.3, 9.77],
        [14.48, 12.95],
        [6.7, 20.73],
      ],
      [2, 2, 2, 2],
      p,
    ),
  ],
  'laser-handpiece': (p) => [
    poly(
      [
        [16.27, 3.49],
        [20.51, 7.73],
        [12.73, 15.51],
        [8.49, 11.27],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M10.6 13.4L8.5 15.5'),
    path('M18.39 5.61L21 3'),
    path('M5.5 18.5L3.5 20.5M5 15.5L2.5 15.5M8.5 19L8.5 21.5'),
  ],
  'phototherapy-panel': (p) => [
    rect(7, 3, 10, 15, R(2, p, 5)),
    path('M10.5 6.5L10.5 14.5'),
    path('M13.5 6.5L13.5 14.5'),
    path('M2.5 6.5L4.5 7.5M2.5 10.5L4.5 10.5M2.5 14.5L4.5 13.5'),
    path('M21.5 6.5L19.5 7.5M21.5 10.5L19.5 10.5M21.5 14.5L19.5 13.5'),
    path('M12 18v3M8 21h8'),
  ],
  wart: () => [
    path(
      'M2.5 12.5L6 12.5C5.5 10.5 6.5 9 8 9C7.5 6.5 10.5 5 12 7C13.5 5 16.5 6.5 16 9C17.5 9 18.5 10.5 18 12.5L21.5 12.5',
    ),
    dot(9, 10.5),
    dot(12.5, 8.5),
    dot(14.5, 11),
    path('M2.5 17C5.5 15.5 9 15.5 12 17S18.5 18.5 21.5 17'),
  ],
  'blister-finger': () => [
    path('M6.5 21.5L6.5 7A4 4 0 0 1 14.5 7L14.5 11.5C18 11.5 19 17 14.5 17.5L14.5 21.5'),
    path('M9 8L9 6.5A1.5 1.5 0 0 1 12 6.5L12 8Z'),
    path('M9 13.5L12 13.5'),
  ],
  'rash-arm': () => [
    path(
      'M2.5 9L11.5 9C13 9 14.5 6 16.3 6C17.7 6 17.7 7.5 16.5 9.5L19.5 9.5C22 9.5 22 17.5 19.5 18C17 18.5 14.5 18.5 12 18.5L2.5 18.5',
    ),
    dot(5.5, 12),
    dot(9, 15),
    dot(11.5, 12),
    dot(5.5, 15.5),
    dot(15, 14),
  ],
  'acne-face': (p) => [
    round(12, 12, 9.5, p),
    dot(9, 10),
    dot(15, 10),
    path('M9.5 16.5C11 15.5 13 15.5 14.5 16.5'),
    round(7, 13.5, 1, p),
    round(16.5, 14, 1, p),
    round(13.5, 6, 1, p),
  ],
  'sweat-gland': () => [
    path('M2.5 8L9 8'),
    path('M15 8L21.5 8'),
    path('M12 8L12 13C12 15 16 14.5 16 17S13.5 21 11 21S7 19.5 7 17.5S9 14.5 10.5 15S12 18 10.5 18.5'),
    path('M12 2.5C13 3.8 13.5 4.5 13.5 5.3A1.5 1.5 0 0 1 10.5 5.3C10.5 4.5 11 3.8 12 2.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cryotherapy-canister': P(5, ['press'], press(3, [4.25, 3.5], 1)),
  'ring-curette': P(3, ['swing'], swing(ALL, [4.35, 19.9], 8)),
  'laser-handpiece': P(4, ['flicker'], flicker(3, [5.5, 18.5])),
  'phototherapy-panel': P(6, ['flicker'], flicker([1, 2], [12, 10.5])),
  wart: P(5, ['pop'], pop(0, [12, 12.5], 0.1)),
  'blister-finger': P(3, ['pop'], pop(0, [12.01, 12.25], 0.08)),
  'rash-arm': P(6, ['rattle'], rattle(ALL, [11.94, 12.25], 0.8)),
  'acne-face': P(7, ['flicker'], flicker([4, 5, 6], [11.75, 10])),
  'sweat-gland': P(4, ['lift'], lift(3, [12, 4.65], 1)),
}
