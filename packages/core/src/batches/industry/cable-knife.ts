// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cable-knife': 'industry',
  'multi-socket-adapter': 'industry',
  'cord-winder': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'cable-knife': (p) => [
    poly(
      [
        [2.51, 17.16],
        [9.94, 9.73],
        [13.12, 12.91],
        [5.7, 20.34],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M9.94 9.73L14.18 5.49C15.95 3.72 18.07 4.43 20.55 6.9C18.42 6.2 17.36 6.55 16.3 7.61L12.06 11.85Z'),
    path('M6.23 16.63L8.35 14.51'),
  ],
  'multi-socket-adapter': (p) => [
    rect(3, 3, 18, 15, R(3.5, p, 7.5)),
    round(8, 8, 2.5, p),
    round(16, 8, 2.5, p),
    round(12, 13.5, 2.5, p),
    path('M9 18v3.5M15 18v3.5'),
  ],
  'cord-winder': () => [
    path('M4.5 3c0 2.5 1.5 4 4 4h7c2.5 0 4-1.5 4-4'),
    path('M4.5 21c0-2.5 1.5-4 4-4h7c2.5 0 4 1.5 4 4'),
    path('M8.5 7v10M15.5 7v10'),
    path('M6 10l12 1M6 13l12 1'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cable-knife': P(3, ['slice'], lift(ALL, [20.55, 4.51], 1)),
  'multi-socket-adapter': P(5, ['press'], press(ALL, [12, 21.5], 1)),
  'cord-winder': P(4, ['turn'], swing(ALL, [12, 12], 10)),
}
