// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'banana-bunch': 'produce',
  physalis: 'produce',
  rosehip: 'produce',
  'olive-crate': 'produce',
  'apple-core': 'produce',
  'orange-slice': 'produce',
}

export const recipes: Record<string, Recipe> = {
  'banana-bunch': (p) => [
    path('M14.5 5C15 12 11.5 16.5 4 16.5C3.5 18 4 19.5 5.5 20C14.5 21 20 14.5 18.5 5Z'),
    path('M18.5 5C21.5 11.5 19.5 19 12.5 22C10.5 22.8 8.5 22.5 7.01 20.1'),
    path('M16 9C17 14.5 13.5 19 8.01 20.08'),
    rect(14, 2, 5, 3, R(1, p, 1.5)),
  ],
  physalis: (p) => [
    path('M12 3C13 6 20.5 8 20.5 14C20.5 17 18.5 19 16.5 19.5L12 22L7.5 19.5C5.5 19 3.5 17 3.5 14C3.5 8 11 6 12 3Z'),
    path('M12 3C10 8 6 10 7.5 19.5'),
    path('M12 3C14 8 18 10 16.5 19.5'),
    round(12, 14.5, 3.5, p),
  ],
  rosehip: () => [
    path('M12 6C15.5 6 18 8.5 18 12S15 19 12 19S6 15.5 6 12S8.5 6 12 6Z'),
    path('M12 19L8.5 22.5M12 19L12 22.5M12 19L15.5 22.5'),
    path('M12 6V2'),
    path('M12 4.5C14 1.5 16.5 1.5 19 2.5C17.5 5 15 6 12 4.5Z'),
  ],
  'olive-crate': (p) => [
    rect(3, 13, 18, 8, R(1.5, p, 4)),
    path('M3 17L21 17'),
    path('M6.5 13C5 11 5.5 8.5 7.5 8S11 9 10.5 11C10.3 11.8 10 12.5 9.5 13'),
    path('M13 13C11.5 10.5 12 7.5 14 7S17.5 8.5 17 10.5C16.7 11.5 16.3 12.3 15.5 13'),
    path('M10.5 8C11 5 13 3 16 2.5C16 5 14 7 10.5 8Z'),
  ],
  'apple-core': () => [
    path(
      'M5.5 7C7.5 5.5 10 6 12 7.5C14 6 16.5 5.5 18.5 7C14.5 8.5 14 11 14 13S14.5 17.5 18.5 19C16.5 21.5 14 22 12 20.5C10 22 7.5 21.5 5.5 19C9.5 17.5 10 15 10 13S9.5 8.5 5.5 7Z',
    ),
    path('M12 7.5C12 5.5 12.5 4 14.5 3'),
    dot(12, 12),
    dot(12, 15),
  ],
  'orange-slice': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 6.5, p),
    path('M12 5.5L12 18.5M6.4 8.8L17.6 15.2M6.4 15.2L17.6 8.8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'banana-bunch': P(4, ['sway'], swing(ALL, [11.83, 2], 8)),
  physalis: P(4, ['sway'], swing(ALL, [12, 3], 8)),
  rosehip: P(4, ['sway'], swing(ALL, [12.5, 1.9], 8)),
  'olive-crate': P(5, ['rattle'], rattle([2, 3, 4], [11.36, 7.75], 0.8)),
  'apple-core': P(4, ['wobble'], swing(ALL, [12, 21.34], 8)),
  'orange-slice': P(3, ['spin'], swing(ALL, [12, 12], 30)),
}
