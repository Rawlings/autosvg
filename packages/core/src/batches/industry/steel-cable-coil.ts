// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'steel-cable-coil': 'industry',
  'davit-arm': 'industry',
  'bosun-chair': 'industry',
  'suspended-platform': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'steel-cable-coil': (p) => [
    rect(3, 3.5, 4, 17, R(2, p, 2)),
    rect(17, 3.5, 4, 17, R(2, p, 2)),
    path('M7 7h10M7 17h10'),
    path('M9 17l3-10M12.5 17l3-10'),
  ],
  'davit-arm': () => [
    path('M6 21V10c0-4 2.5-6.5 7-6.5h5'),
    path('M3 21L11 21'),
    path('M6 13L13 3.5'),
    path('M18 3.5L18 12'),
    path('M18 12v2c0 1 2.5 .5 2.5 2.5S19 19 18 19s-2.5-.7-2.5-2.2'),
  ],
  'bosun-chair': (p) => [
    round(12, 4, 1.5, p),
    path('M10.9 5L4 16M13.1 5L20 16'),
    rect(3, 16, 18, 3, R(1, p, 1.5)),
    round(12, 10.5, 1.5, p),
    path('M12 12L12 16M9.5 19L9.5 21.5M14.5 19L14.5 21.5'),
  ],
  'suspended-platform': (p) => [
    path('M6 3.5L6 14'),
    path('M18 3.5L18 14'),
    rect(3, 14, 18, 7, R(1.5, p, 3.5)),
    path('M3 17.5L21 17.5'),
    round(12, 9, 2, p),
    path('M9 14L9 13.5C9 12 10.5 11 12 11S15 12 15 13.5L15 14'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'steel-cable-coil': P(4, ['swing'], swing(3, [12.25, 12], 8)),
  'davit-arm': P(5, ['swing'], swing([3, 4], [18, 3.5], 8)),
  'bosun-chair': P(5, ['swing'], swing(ALL, [12, 2.5], 6)),
  'suspended-platform': P(6, ['swing'], swing(ALL, [12, 3.5], 4)),
}
