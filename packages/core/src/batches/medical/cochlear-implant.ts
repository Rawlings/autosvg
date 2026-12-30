// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, pop, press, stagger } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cochlear-implant': 'medical',
  audiometer: 'medical',
  'audiogram-chart': 'medical',
  tonsils: 'medical',
}

export const recipes: Record<string, Recipe> = {
  'cochlear-implant': (p) => [
    path('M3 11C3 6.5 6 3.5 9.5 3.5S15.5 6.5 15.5 10C15.5 14 12 14.5 12 17.5C12 20 10.5 21.5 8.5 21.5S5 20 5 18'),
    path('M7 11C7 9 8 8 9.5 8S12 9 12 10.5'),
    round(18.5, 7, 3, p),
    path('M18.5 10L18.5 14C18.5 16.5 16.5 17.5 14.5 17'),
  ],
  audiometer: (p) => [
    rect(2.5, 13, 19, 8, R(2.5, p, 4)),
    dot(7, 17),
    dot(11, 17),
    path('M14.5 17L18 17'),
    rect(5, 7, 3.5, 3.5, R(1.5, p, 1.75)),
    rect(15.5, 7, 3.5, 3.5, R(1.5, p, 1.75)),
    path('M6.5 7C6.5 1.5 17.5 1.5 17.5 7'),
  ],
  'audiogram-chart': (p) => [
    pline(
      [
        [3.5, 3],
        [3.5, 20.5],
        [21, 20.5],
      ],
      [0, 1, 0],
      p,
    ),
    round(8, 7.5, 1.5, p),
    round(13.5, 9.5, 1.5, p),
    round(19, 15, 1.5, p),
    path('M9.5 8L12 9'),
    path('M14.69 10.41L17.9 13.98'),
  ],
  tonsils: () => [
    path('M12 2.5C18 2.5 21.5 6 21.5 11C21.5 17 17 21.5 12 21.5S2.5 17 2.5 11C2.5 6 6 2.5 12 2.5Z'),
    path('M10.5 2.6L10.5 7.5C10.5 10 13.5 10 13.5 7.5L13.5 2.6'),
    path('M2.72 8.94C7 9 8 12 8 13.5S6.5 17 4 16.5'),
    path('M21.28 8.94C17 9 16 12 16 13.5S17.5 17 20 16.5'),
    path('M9 17.5C10 15.5 14 15.5 15 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cochlear-implant': P(4, ['pop'], pop(2, [18.5, 7], 0.15)),
  audiometer: P(7, ['press'], press([4, 5, 6], [12, 2.88], 0.9)),
  'audiogram-chart': P(6, ['stagger'], ...stagger([1, 2, 3], { x: 0, y: -1.2 })),
  tonsils: P(5, ['pop'], pop([2, 3], [12, 12.76], 0.12)),
}
