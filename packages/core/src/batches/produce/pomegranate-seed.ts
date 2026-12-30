// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pomegranate-seed': 'produce',
  pistachio: 'produce',
  almond: 'produce',
}

export const recipes: Record<string, Recipe> = {
  'pomegranate-seed': (p) => [
    path('M12 7C17 7 21 10 21 14.5S17 21.5 12 21.5S3 19 3 14.5S7 7 12 7Z'),
    path('M9.09 7.36L8 3L10.5 4.5L12 2.5L13.5 4.5L16 3L14.91 7.36'),
    round(9, 13, 1.5, p),
    round(14.5, 12.5, 1.5, p),
    round(12, 17, 1.5, p),
  ],
  pistachio: () => [
    path(
      'M13.15 4C9.8 3.8 6.75 6.08 5 9.12C2.75 13.01 3.35 17.98 7.25 20.23S15.75 20.51 18 16.62C19.75 13.58 20.2 9.8 18.35 7C16.1 10.9 13.23 13.87 10 15.46C9.77 11.87 10.9 7.9 13.15 4Z',
    ),
    path('M12.4 5.3C13.91 3.29 15.45 3.02 16.75 3.77S18.59 5.99 17.6 8.3'),
  ],
  almond: () => [
    path('M19.5 4.5C21.5 10.5 19.5 15.5 15.5 18S6.5 21 4.5 17.5S4 9 8.5 7S15.5 4.5 19.5 4.5Z'),
    path('M9 16C12 15 15.5 12 16.5 8'),
    path('M7 13C8.5 12.5 10 11 11 9.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pomegranate-seed': P(5, ['pop'], pop([2, 3, 4], [11.75, 14.75], 0.2)),
  pistachio: P(2, ['rattle'], rattle(ALL, [11.62, 12.28], 0.8)),
  almond: P(3, ['swing'], swing(ALL, [11.96, 12.25], 10)),
}
