// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, rattle, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'marigold-garland': 'holidays',
  'sugar-skull': 'holidays',
  'papel-picado': 'holidays',
  'ofrenda-altar': 'holidays',
  'galette-crown': 'holidays',
  'mardi-gras-beads': 'holidays',
  'samba-headdress': 'holidays',
  'feather-mask': 'holidays',
  'parade-float': 'holidays',
  'maple-leaf-flag': 'holidays',
}

export const recipes: Record<string, Recipe> = {
  'marigold-garland': () => [
    path(
      'M6.20 9.30C7.05 7.83 9.39 9.18 8.54 10.65C10.24 10.65 10.24 13.35 8.54 13.35C9.39 14.82 7.05 16.17 6.20 14.70C5.35 16.17 3.01 14.82 3.86 13.35C2.16 13.35 2.16 10.65 3.86 10.65C3.01 9.18 5.35 7.83 6.20 9.30z',
    ),
    path(
      'M12.00 12.90C13.13 10.94 16.25 12.74 15.12 14.70C17.39 14.70 17.39 18.30 15.12 18.30C16.25 20.26 13.13 22.06 12.00 20.10C10.87 22.06 7.75 20.26 8.88 18.30C6.61 18.30 6.61 14.70 8.88 14.70C7.75 12.74 10.87 10.94 12.00 12.90z',
    ),
    path(
      'M17.80 9.30C18.65 7.83 20.99 9.18 20.14 10.65C21.84 10.65 21.84 13.35 20.14 13.35C20.99 14.82 18.65 16.17 17.80 14.70C16.95 16.17 14.61 14.82 15.46 13.35C13.76 13.35 13.76 10.65 15.46 10.65C14.61 9.18 16.95 7.83 17.80 9.30z',
    ),
    path('M3 3C3 6 3.8 8 4.75 8.72'),
    path('M21 3C21 6 20.2 8 19.25 8.72'),
    path('M8.64 13.95L8.88 14.7'),
    path('M15.36 13.95L15.12 14.7'),
    dot(12, 16.5),
  ],
  'sugar-skull': (p) => [
    path(
      'M5 10.5C5 6 8 3 12 3S19 6 19 10.5C19 13 18 14.5 16.5 15.5L16.5 19C16.5 20 15.5 21 14.5 21L9.5 21C8.5 21 7.5 20 7.5 19L7.5 15.5C6 14.5 5 13 5 10.5Z',
    ),
    round(9, 11, 2, p),
    round(15, 11, 2, p),
    path('M12 14L11 15.8L13 15.8Z'),
    path('M9.5 18.5L14.5 18.5'),
    path('M12 5.5C11 4.5 9.5 6 12 7.5C14.5 6 13 4.5 12 5.5Z'),
  ],
  'papel-picado': (p) => [
    path('M2.5 5.5C8 7.5 16 7.5 21.5 5.5'),
    path('M4 6.5L10 7.1L10 18.5L8.5 17L7 18.5L5.5 17L4 18.5Z'),
    path('M14 7.1L20 6.5L20 18.5L18.5 17L17 18.5L15.5 17L14 18.5Z'),
    round(7, 12, 1.5, p),
    round(17, 12, 1.5, p),
  ],
  'ofrenda-altar': (p) => [
    rect(9, 4, 6, 7, R(1, p, 3)),
    round(12, 7.5, 1.5, p),
    pline(
      [
        [6, 11],
        [18, 11],
        [18, 16],
        [6, 16],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [3, 16],
        [21, 16],
        [21, 21],
        [3, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M5 16L5 12'),
    path('M19 16L19 12'),
    path('M5 7.5Q6.5 9.5 5 10Q3.5 9.5 5 7.5Z'),
    path('M19 7.5Q20.5 9.5 19 10Q17.5 9.5 19 7.5Z'),
  ],
  'galette-crown': () => [
    path('M3 14C3 11.5 7 10 12 10S21 11.5 21 14L21 16.5C21 19 17 20.5 12 20.5S3 19 3 16.5Z'),
    path('M7 10.5L6 3.5L9.5 6.5L12 2.5L14.5 6.5L18 3.5L17 10.5'),
    path('M8 13.5L10 17'),
    path('M12.5 13.5L14.5 17'),
  ],
  'mardi-gras-beads': (p) => [
    round(5, 4.5, 2, p),
    round(4.5, 9.5, 2, p),
    round(6.5, 14.5, 2, p),
    round(11, 17.5, 2, p),
    round(16, 16, 2, p),
    round(19, 11.5, 2, p),
    round(19.5, 6.5, 2, p),
    path('M11 19.5L9.5 21.5L12.5 21.5Z'),
  ],
  'samba-headdress': () => [
    path('M7.5 16A4.5 4.5 0 0 0 16.5 16L16.5 14.5L7.5 14.5Z'),
    path('M7.5 14.5C8 12 10 11 12 11S16 12 16.5 14.5'),
    path('M10.3 11.2C9 8 10 4.5 12 3.5C14 4.5 15 8 13.7 11.2'),
    path('M8.34 12.61C5 12 3 9.5 3 6.5C6 6.5 9 8.5 9.95 11.39'),
    path('M15.66 12.61C19 12 21 9.5 21 6.5C18 6.5 15 8.5 14.05 11.39'),
    dot(10.5, 17),
    dot(13.5, 17),
  ],
  'feather-mask': () => [
    path(
      'M3 14C5 11.5 9 11.5 12 13.5C15 11.5 19 11.5 21 14C21 18 18.5 20.5 16 20.5C14 20.5 13 18.5 12 18.5S10 20.5 8 20.5C5.5 20.5 3 18 3 14Z',
    ),
    path('M6.5 15.5Q8.5 14 10 16Q8 17.5 6.5 15.5Z'),
    path('M17.5 15.5Q15.5 14 14 16Q16 17.5 17.5 15.5Z'),
    path('M12 13.5C9 10 9 5.5 12 3.5C15 5.5 15 10 12 13.5Z'),
    path('M8.95 12.22C6 10.5 4.5 8 5 5.5C7.5 5.5 9.5 7.5 9.92 9.47'),
    path('M15.05 12.22C18 10.5 19.5 8 19 5.5C16.5 5.5 14.5 7.5 14.08 9.47'),
  ],
  'parade-float': (p) => [
    path('M3 17h18v-4H3z'),
    round(7, 19.5, 2, p),
    round(17, 19.5, 2, p),
    path('M6 13C6 9 9 7 12 7s6 2 6 6'),
    path('M12 7L12 2.5L16.5 4.3L12 7'),
  ],
  'maple-leaf-flag': (p) => [
    path('M3 3L3 21'),
    rect(3, 4, 18, 14, R(1, p, 7)),
    path('M12 6L13.3 8.5L15.5 7.5L14.9 10.7L17 11.2L14 14L10 14L7 11.2L9.1 10.7L8.5 7.5L10.7 8.5Z'),
    path('M12 14L12 16'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'marigold-garland': P(8, ['sway'], swing(ALL, [12, 3], 4)),
  'sugar-skull': P(6, ['rattle'], swing(ALL, [12, 21], 8)),
  'papel-picado': P(
    5,
    ['flutter'],
    on([1, 3], [7, 6.5], wave(1, { n: 2, r: 6 })),
    on([2, 4], [17, 6.5], wave(1, { n: 2, r: 6, t: 0.2, w: 0.8 })),
  ),
  'ofrenda-altar': P(8, ['flicker'], flicker([6, 7], [12, 10])),
  'galette-crown': P(4, ['bounce'], lift(1, [12, 10.5], 1)),
  'mardi-gras-beads': P(8, ['swing'], swing(ALL, [12, 2.5], 4)),
  'samba-headdress': P(
    7,
    ['sway'],
    on(2, [12, 11.2], wave(1, { n: 2, r: 4 })),
    on(3, [9.95, 12.61], wave(1, { n: 2, r: 5, t: 0.15, w: 0.8 })),
    on(4, [14.05, 12.61], wave(1, { n: 2, r: -5, t: 0.25, w: 0.75 })),
  ),
  'feather-mask': P(
    6,
    ['flutter'],
    on(3, [12, 13.5], wave(1, { n: 2, r: 5 })),
    on([4, 5], [12, 12.22], wave(1, { n: 2, r: 6, t: 0.2, w: 0.8 })),
  ),
  'parade-float': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'maple-leaf-flag': P(
    4,
    ['flutter'],
    on(1, [3, 11], wave(1, { n: 2, r: 4 })),
    on([2, 3], [7, 11], wave(1, { n: 2, r: 4, t: 0.15, w: 0.85 })),
  ),
}
