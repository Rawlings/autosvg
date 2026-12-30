// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, swing, wave } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'red-envelope': 'holidays',
  zongzi: 'holidays',
  'dragon-boat': 'holidays',
  tangyuan: 'holidays',
  daruma: 'holidays',
  'maneki-neko': 'holidays',
  koinobori: 'holidays',
}

export const recipes: Record<string, Recipe> = {
  'red-envelope': (p) => [
    rect(5, 3, 14, 18, R(2, p, 7)),
    path('M5 6.5C9 10 15 10 19 6.5'),
    round(12, 11.5, 2.5, p),
    path('M9 17.5L15 17.5'),
  ],
  zongzi: () => [
    path('M10.5 4C11.3 2.8 12.7 2.8 13.5 4L21 17C22 19 21 20.5 19 20.5L5 20.5C3 20.5 2 19 3 17Z'),
    path('M6.6 10.77C11 14 15 17 16.5 20.5'),
    path('M17.4 10.77C13 14 9 17 7.5 20.5'),
  ],
  'dragon-boat': () => [
    path('M3 13L18 13L15.5 17.5L5.5 17.5Z'),
    path(
      'M18 13C18.5 11 16.5 9.5 16.5 7C16.5 4 19 3 21.5 4.5L19.5 6L21 7.5C20 8.5 19.5 9 19.5 10C19.5 11 18.5 12.5 18 13Z',
    ),
    path('M3 13C2 11 2.5 9 4.5 7.5C4.5 10 5.5 11.5 7.5 13'),
    path('M8.5 13L6.5 20'),
    path('M13.5 13L11.5 20'),
  ],
  tangyuan: (p) => [
    path('M3 11.5L21 11.5C21 16.5 17 20 12 20S3 16.5 3 11.5Z'),
    round(7.5, 9, 2.5, p),
    round(12, 7, 2.5, p),
    round(16.5, 9, 2.5, p),
  ],
  daruma: (p) => [
    path('M12 3C17.5 3 21 8 21 13.5C21 18.5 18 21 12 21S3 18.5 3 13.5C3 8 6.5 3 12 3Z'),
    path('M12 8C13.5 6 17.5 6.5 17.5 10.5C17.5 13.5 15 15 12 15S6.5 13.5 6.5 10.5C6.5 6.5 10.5 6 12 8Z'),
    dot(9.5, 10.5),
    round(14.5, 10.5, 1, p),
    path('M8 18C10.5 19 13.5 19 16 18'),
  ],
  'maneki-neko': (p) => [
    path('M9.5 11C8 10 7.5 8 8 3L11.5 5.5L15.5 5.5L19 3C19.5 8 19 10 17.5 11'),
    path('M9.5 11C11.5 12.5 15.5 12.5 17.5 11'),
    path('M9.5 11C7.5 13 7 17 7.5 21L19.5 21C20 17 19.5 13 17.5 11'),
    path('M7.7 15C4.5 14 4 10 4.5 8C6 7 8 8 8.61 10.1'),
    dot(11.5, 8.5),
    dot(15.5, 8.5),
    round(13.5, 16, 2.5, p),
  ],
  koinobori: () => [
    path('M3.5 2.5L3.5 21.5'),
    path('M3.5 6C9 3.5 14 8.5 21 5.5L18 11L21 16.5C14 19 9 13.5 3.5 16'),
    path('M8 5.32C10 9 10 13 8 15.5'),
    dot(6, 9.5),
    path('M13 7.5Q15.5 11 13 14.5'),
    path('M16 7.5Q18 11 16 14.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'red-envelope': P(4, ['bounce'], lift(ALL, [12, 21], 1)),
  zongzi: P(3, ['rattle'], swing(ALL, [12, 20.5], 6)),
  'dragon-boat': P(5, ['sway'], swing(ALL, [12, 20], 4)),
  tangyuan: P(4, ['boil'], lift([1, 2, 3], [12, 11.5], 1)),
  daruma: P(5, ['rattle'], swing(ALL, [12, 21], 10)),
  'maneki-neko': P(7, ['wave'], swing(3, [7.7, 13], 14)),
  koinobori: P(
    6,
    ['flutter'],
    on([1, 2, 3], [3.5, 11.22], wave(1, { n: 2, r: 4 })),
    on([4, 5], [13, 11], wave(1, { n: 2, r: 4, t: 0.2, w: 0.8 })),
  ),
}
