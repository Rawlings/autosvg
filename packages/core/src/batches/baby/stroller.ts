// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  stroller: 'baby',
  pram: 'baby',
  'baby-sling': 'baby',
  'baby-walker': 'baby',
  'baby-bouncer': 'baby',
  'baby-swing': 'baby',
  'activity-gym': 'baby',
  'crib-mobile': 'baby',
  rattle: 'baby',
}

export const recipes: Record<string, Recipe> = {
  stroller: (p) => [
    path('M3 3.5L5.5 3.5L12 15L17.5 15'),
    path('M9.5 10.5L20.5 10.5C20.5 13 19.5 15 17.5 15'),
    path('M12.5 10.5C12.5 6 16 3.5 20.5 3.5L20.5 10.5Z'),
    round(9, 19, 2, p),
    round(18, 19, 2, p),
  ],
  pram: (p) => [
    path('M5 10h16c0 4-3 6.5-6.5 6.5h-3C8 16.5 5 14 5 10z'),
    path('M13 10V3c4.5 0 8 3 8 7'),
    path('M3 5L5 10'),
    round(8, 19.5, 2, p),
    round(18, 19.5, 2, p),
  ],
  'baby-sling': (p) => [
    round(12, 6, 3, p),
    path('M5 21L5 15A7 5.5 0 0 1 19 15L19 21'),
    path('M6.2 12L17 19.5'),
    round(10, 17, 2.5, p),
  ],
  'baby-walker': (p) => [
    rect(3, 8.5, 18, 4, R(2, p, 2)),
    path('M9 8.5L9 5.5C9 3.5 15 3.5 15 5.5L15 8.5'),
    path('M6 12.5L4.5 18'),
    path('M18 12.5L19.5 18'),
    path('M4.5 18L19.5 18'),
    dot(5.5, 20),
    dot(18.5, 20),
  ],
  'baby-bouncer': (p) => [
    path('M4 4.5C6.5 5 7.5 8 8.5 11C9.3 13.5 11.5 14 14 14L20.5 14'),
    path('M8.5 13.5L5.5 19.5L20.5 19.5L16.5 14'),
    round(13, 7, 2.5, p),
  ],
  'baby-swing': () => [
    path('M8 3L16 3'),
    path('M8 3L3 21'),
    path('M16 3L21 21'),
    path('M10 3L9 13'),
    path('M14 3L15 13'),
    path('M7.5 13L16.5 13C16.5 16 15 18 12 18S7.5 16 7.5 13Z'),
  ],
  'activity-gym': (p) => [
    path('M3 19.5C3 -0.5 21 -0.5 21 19.5'),
    path('M3 19.5L21 19.5'),
    path('M9 5.32L9 9.5'),
    round(9, 11.5, 2, p),
    path('M15 5.32L15 11.5'),
    rect(13, 11.5, 4, 4, R(1, p, 2)),
  ],
  'crib-mobile': (p) => [
    path('M12 3L12 7'),
    path('M5 10.5C5 5.9 19 5.9 19 10.5'),
    path('M5 10.5L5 14'),
    path('M12 7L12 17'),
    path('M19 10.5L19 14'),
    round(5, 16, 2, p),
    round(12, 19, 2, p),
    round(19, 16, 2, p),
  ],
  rattle: (p) => [
    round(13, 11, 5.5, p),
    path('M9.1 7.1C9.1 11.6 12.4 14.9 16.9 14.9'),
    path('M9.1 14.9L7.3 16.7'),
    round(5.5, 18.5, 2.5, p),
    path('M16.5 3C18.7 3.6 20.4 5.3 21 7.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  stroller: P(5, ['rattle'], rattle(ALL, [11.75, 21], 0.9)),
  pram: P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.9)),
  'baby-sling': P(4, ['swing'], swing(ALL, [12, 21], 4)),
  'baby-walker': P(7, ['rattle'], rattle(ALL, [12, 20.5], 0.9)),
  'baby-bouncer': P(3, ['press'], press(ALL, [12.25, 19.5], 1)),
  'baby-swing': P(6, ['swing'], swing([3, 4, 5], [12, 3], 10)),
  'activity-gym': P(6, ['swing'], swing([2, 3], [9, 5.32], 10), swing([4, 5], [15, 5.32], 8)),
  'crib-mobile': P(8, ['swing'], swing(ALL, [12, 3], 6)),
  rattle: P(5, ['rattle'], rattle(ALL, [3, 21], 1)),
}
