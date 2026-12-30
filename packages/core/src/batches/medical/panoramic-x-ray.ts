// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, lift, P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'panoramic-x-ray': 'medical',
  'bite-wing-film': 'medical',
  'intraoral-camera': 'medical',
  'spit-basin': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'panoramic-x-ray': (p) => [
    rect(2.5, 4.5, 19, 15, R(3, p, 7.5)),
    path('M5.5 8C7.5 12.5 16.5 12.5 18.5 8'),
    path('M5.5 12C7.5 17 16.5 17 18.5 12'),
    path('M5.5 8L5.5 12'),
    path('M9.5 11.1L9.5 15.4'),
    path('M14.5 11.1L14.5 15.4'),
    path('M18.5 8L18.5 12'),
  ],
  'bite-wing-film': (p) => [
    rect(2.5, 3.5, 16, 17, R(3, p, 8)),
    pline(
      [
        [18.5, 10],
        [21.5, 10],
        [21.5, 14],
        [18.5, 14],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path(
      'M10.5 8.2C9.5 8.2 8.8 7 7.5 7C6 7 5.5 8.5 5.7 10C5.9 11.8 6.8 12 7.1 14C7.4 15.8 7.6 17 8.6 17C9.6 17 9.3 14 10.5 14S11.4 17 12.4 17C13.4 17 13.6 15.8 13.9 14C14.2 12 15.1 11.8 15.3 10C15.5 8.5 15 7 13.5 7C12.2 7 11.5 8.2 10.5 8.2z',
    ),
  ],
  'intraoral-camera': (p) => [
    path(
      'M7.5 2.5C9.5 2.5 10 4 11.5 4L19.5 4C20.5 4 21 5 21 6S20.5 8 19.5 8L11.5 8C10 8 9.5 9.5 7.5 9.5C5.5 9.5 4 8 4 6S5.5 2.5 7.5 2.5Z',
    ),
    round(7.5, 6, 1.5, p),
    path(
      'M7 13.5C6 13.5 5 12.8 4.3 13C3 13.5 3 15 3.5 16.5C4.3 18.5 4.5 21.5 5.8 21.5S7 18.5 8 18.5S9 21.5 10.2 21.5S11.7 18.5 12.5 16.5C13 15 13 13.5 11.7 13C11 12.8 10 13.5 9 13.5Z',
    ),
  ],
  'spit-basin': () => [
    path('M3.5 11.5H20.5C20.5 15 17 17 12 17S3.5 15 3.5 11.5z'),
    path('M12 17L12 21'),
    path('M7.5 21L16.5 21'),
    path('M17 11.5V6C17 2.5 11.5 2.5 11.5 6V6.5'),
    dot(11.5, 9),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'panoramic-x-ray': P(7, ['flicker'], flicker([1, 2, 3, 4, 5, 6], [12, 11.88])),
  'bite-wing-film': P(3, ['pop'], pop(2, [10.5, 12], 0.15)),
  'intraoral-camera': P(3, ['lift'], lift([0, 1], [12.5, 6], -1)),
  'spit-basin': P(5, ['drip'], lift(4, [11.5, 9], 1)),
}
