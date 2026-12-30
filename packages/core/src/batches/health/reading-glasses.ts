// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'reading-glasses': 'health',
  'bifocal-glasses': 'health',
  monocle: 'health',
  'pince-nez': 'health',
  lorgnette: 'health',
  'glasses-case': 'health',
  'lens-cloth': 'health',
  'handheld-magnifier': 'health',
  'color-vision-plate': 'health',
}

export const recipes: Record<string, Recipe> = {
  'reading-glasses': () => [
    path('M3 12L10 12C10 15 8.5 17 6.5 17S3 15 3 12Z'),
    path('M14 12L21 12C21 15 19.5 17 17.5 17S14 15 14 12Z'),
    path('M10 12.5C11 11 13 11 14 12.5'),
    path('M3 12L5.5 7.5M21 12L18.5 7.5'),
  ],
  'bifocal-glasses': (p) => [
    rect(2.5, 7.5, 8, 9, R(3.5, p, 4)),
    rect(13.5, 7.5, 8, 9, R(3.5, p, 4)),
    path('M10.5 11C11.3 10 12.7 10 13.5 11'),
    path('M2.5 12.8L10.5 12.8'),
    path('M13.5 12.8L21.5 12.8'),
  ],
  monocle: (p) => [round(10, 9, 6.5, p), round(10, 9, 4, p), path('M16.5 9C19 11 17 14 18 16S21 18 20.5 21')],
  'pince-nez': (p) => [
    round(6.5, 9.5, 4, p),
    round(17.5, 9.5, 4, p),
    path('M10.2 8C10 4 14 4 13.8 8'),
    path('M2.5 9.5C2 13.5 2.5 16.5 6 19'),
  ],
  lorgnette: (p) => [
    round(7, 7.5, 3.5, p),
    round(16, 7.5, 3.5, p),
    path('M10.5 7.5C11 6.5 12 6.5 12.5 7.5'),
    path('M18.91 9.44C21 11 21 12.5 20.5 14L17 20.5'),
  ],
  'glasses-case': (p) => [
    round(8.5, 11, 2.5, p),
    round(15.5, 11, 2.5, p),
    path('M11 11C11.5 10 12.5 10 13 11'),
    path('M2.5 14L21.5 14C21.5 18 19 20.5 15.5 20.5L8.5 20.5C5 20.5 2.5 18 2.5 14Z'),
    path('M3.5 14L3.5 8C3.5 5.5 5.5 3.5 8 3.5L16 3.5C18.5 3.5 20.5 5.5 20.5 8L20.5 14'),
  ],
  'lens-cloth': (p) => [
    path('M3.5 3.5C8.5 5 15.5 5 20.5 3.5C19 8.5 19 15.5 20.5 20.5C15.5 19 8.5 19 3.5 20.5C5 15.5 5 8.5 3.5 3.5Z'),
    round(9, 12, 2, p),
    round(15, 12, 2, p),
    path('M11 12C11.4 11.2 12.6 11.2 13 12'),
  ],
  'handheld-magnifier': (p) => [
    rect(3, 3, 14, 11, R(3.5, p, 5.5)),
    path('M14.19 13.93L16.25 15.25'),
    poly(
      [
        [15, 16.5],
        [17.5, 14],
        [21.5, 18.5],
        [19, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M6.5 7L13.5 7'),
    path('M6.5 10.5L11.5 10.5'),
  ],
  'color-vision-plate': (p) => [
    round(12, 12, 9.5, p),
    pline(
      [
        [9, 8],
        [15, 8],
        [11, 16.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    round(6.5, 11, 1, p),
    round(16.5, 14, 1, p),
    dot(8, 15.5),
    dot(17, 9),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'reading-glasses': P(4, ['lift'], lift(ALL, [12, 12.25], 1)),
  'bifocal-glasses': P(5, ['lift'], lift(ALL, [12, 12], 1)),
  monocle: P(3, ['swing'], swing(ALL, [12.04, 2.5], 8)),
  'pince-nez': P(4, ['rattle'], rattle(ALL, [11.92, 12], 0.8)),
  lorgnette: P(4, ['swing'], swing(ALL, [12.14, 20.5], 8)),
  'glasses-case': P(5, ['lift'], lift([0, 1, 2], [12, 11], 1)),
  'lens-cloth': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'handheld-magnifier': P(5, ['lift'], lift(ALL, [12.06, 11.77], 1)),
  'color-vision-plate': P(6, ['pop'], pop(1, [11.85, 12.25], 0.12)),
}
