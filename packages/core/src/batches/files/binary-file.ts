// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop, stagger } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'binary-file': 'files',
  'font-file': 'files',
  'template-file': 'files',
  'backup-archive': 'files',
}

export const recipes: Record<string, Recipe> = {
  'binary-file': (p) => [
    path('M14 3H8C6.3 3 5 4.3 5 6v12c0 1.7 1.3 3 3 3h8c1.7 0 3-1.3 3-3V8z'),
    path('M14 3v3.5c0 .8.7 1.5 1.5 1.5H19'),
    rect(8, 11.5, 3.5, 6, R(1.75, p, 1.75)),
    path('M13.5 12.75L15.25 11.5L15.25 17.5'),
  ],
  'font-file': (p) => [
    path('M14 3H8C6.3 3 5 4.3 5 6v12c0 1.7 1.3 3 3 3h8c1.7 0 3-1.3 3-3V8z'),
    path('M14 3v3.5c0 .8.7 1.5 1.5 1.5H19'),
    pline(
      [
        [8.5, 18],
        [12, 10.5],
        [15.5, 18],
      ],
      [0, 1, 0],
      p,
    ),
    path('M10 15L14 15'),
  ],
  'template-file': (p) => [
    path('M14 3H8C6.3 3 5 4.3 5 6v12c0 1.7 1.3 3 3 3h8c1.7 0 3-1.3 3-3V8z'),
    path('M14 3v3.5c0 .8.7 1.5 1.5 1.5H19'),
    rect(8, 10.5, 8, 3, R(0.5, p, 1.5)),
    rect(8, 16, 3, 2.5, R(0.5, p, 1.25)),
    path('M13.5 16L16 16'),
    path('M13.5 18.5L16 18.5'),
  ],
  'backup-archive': (p) => [
    rect(3, 4, 18, 5, R(1.5, p, 2.5)),
    path('M5 9v9c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V9'),
    path('M12 17L12 12.21'),
    pline(
      [
        [9.5, 14.5],
        [12, 12],
        [14.5, 14.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'binary-file': P(4, ['lift'], lift([2, 3], [11.63, 14.5], 0.8)),
  'font-file': P(4, ['pop'], pop([2, 3], [12, 14.5], 0.14)),
  'template-file': P(6, ['stagger'], ...stagger([2, 3], { x: 0, y: -0.9 })),
  'backup-archive': P(4, ['lift'], lift([2, 3], [12, 14.6], 1)),
}
