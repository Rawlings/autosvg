// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, press, pulse, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  bodhran: 'instruments',
  darbuka: 'instruments',
  'steel-pan': 'instruments',
  'tubular-bell': 'instruments',
  handbell: 'instruments',
  woodblock: 'instruments',
}

export const recipes: Record<string, Recipe> = {
  bodhran: (p) => [
    round(10.5, 13.5, 8, p),
    path('M10.5 5.5L10.5 21.5'),
    path('M2.5 13.5L18.5 13.5'),
    path('M16.85 3.65L20.85 8.35'),
    dot(16.5, 4),
    dot(20.5, 8),
  ],
  darbuka: () => [
    path(
      'M5 4.5C5 2.5 19 2.5 19 4.5L19 5.5C19 9.5 14.5 10.5 14.5 14L14.5 17C14.5 19 16 19.5 16.5 21L7.5 21C8 19.5 9.5 19 9.5 17L9.5 13.5C9.5 10 5 9.5 5 5.5Z',
    ),
    path('M5 5c0 2 14 2 14 0'),
  ],
  'steel-pan': () => [
    path('M3 11.5C3 6 21 6 21 11.5S3 17 3 11.5Z'),
    path('M3 11.5L3 16C3 21.5 21 21.5 21 16L21 11.5'),
    path('M7 11C7 9.5 10.5 9.5 10.5 11S7 12.5 7 11ZM13.5 11C13.5 9.5 17 9.5 17 11S13.5 12.5 13.5 11Z'),
    path('M4 3.5L9.08 7.57M20 3.5L14.92 7.57'),
  ],
  'tubular-bell': (p) => [
    path('M2.5 3L21.5 3'),
    rect(4, 6, 3, 15, R(1.5, p, 1.5)),
    rect(10.5, 6, 3, 12.5, R(1.5, p, 1.5)),
    rect(17, 6, 3, 10, R(1.5, p, 1.5)),
    path('M5.5 3L5.5 6M12 3L12 6M18.5 3L18.5 6'),
  ],
  handbell: () => [
    path('M9.5 8.44L9.5 5C9.5 2 14.5 2 14.5 5L14.5 8.44'),
    path('M12 8C8 8 7 11 6.5 15C6.2 17 5 18 4 18.5L20 18.5C19 18 17.8 17 17.5 15C17 11 16 8 12 8Z'),
    path('M12 18.5L12 20.5'),
    dot(12, 21),
  ],
  woodblock: (p) => [
    rect(2.5, 11.5, 19, 9.5, R(2, p, 4.75)),
    rect(6, 15, 12, 2.5, R(1, p, 1.25)),
    path('M11 7.5L19.5 2.5'),
    round(9.5, 8, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  bodhran: P(6, ['rattle'], swing([3, 4, 5], [18.5, 6], 20)),
  darbuka: P(2, ['bounce'], swing(ALL, [12, 21], 6)),
  'steel-pan': P(4, ['boil'], pop(2, [12, 11], 0.15), on(3, [12, 5.54], pulse(1, { t: 0.2, w: 0.6, y: 0.8 }))),
  'tubular-bell': P(5, ['rattle'], swing(1, [12, 3], 6)),
  handbell: P(4, ['swing'], swing(ALL, [12, 12.13], 12), on([2, 3], [12, 18.5], pulse(1, { t: 0.3, w: 0.7, r: -10 }))),
  woodblock: P(4, ['press'], press([2, 3], [8, 6], 1.5)),
}
