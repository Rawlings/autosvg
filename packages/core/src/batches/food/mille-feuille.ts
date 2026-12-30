// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'mille-feuille': 'food',
  clafoutis: 'food',
  'tarte-tatin': 'food',
  galette: 'food',
}

export const recipes: Record<string, Recipe> = {
  'mille-feuille': (p) => [
    rect(3, 4.5, 18, 15, R(2, p, 7.5)),
    path('M3 9.5C4.5 8.2 6 10.8 7.5 9.5S10.5 10.8 12 9.5S15 10.8 16.5 9.5S19.5 10.8 21 9.5'),
    path('M3 14.5C4.5 13.2 6 15.8 7.5 14.5S10.5 15.8 12 14.5S15 15.8 16.5 14.5S19.5 15.8 21 14.5'),
    path('M7 7L9 7'),
    path('M11 7L13 7'),
    path('M15 7L17 7'),
  ],
  clafoutis: (p) => [
    path('M2.5 12.5L21.5 12.5L20 17.5C19.5 19 18.5 20 16.5 20L7.5 20C5.5 20 4.5 19 4 17.5Z'),
    round(7.5, 9.5, 3, p),
    round(16, 9.5, 3, p),
    path('M7.5 6.5C8.5 4.5 10 3.5 12 3.5'),
    path('M16 6.5C15.5 4.5 14 3.5 12 3.5'),
    path('M7 16L17 16'),
  ],
  'tarte-tatin': () => [
    path('M2.5 10.5C2.5 7.5 6.8 5 12 5S21.5 7.5 21.5 10.5S17.2 16 12 16S2.5 13.5 2.5 10.5Z'),
    path('M2.5 10.5L2.5 14.5C2.5 17.5 6.8 20 12 20S21.5 17.5 21.5 14.5L21.5 10.5'),
    path('M6 12C6 9 7.5 7.5 10 7.2'),
    path('M10 13.5C10 10 12 7.7 15 7.5'),
    path('M14.5 13C14.5 10.5 15.8 9 18 8.7'),
  ],
  galette: (p) => [
    path(
      'M12 2.5C15 2.5 16.5 4.5 18.5 5.5S21.5 9 21.5 12S20 16.5 18.5 18.5S15 21.5 12 21.5S7.5 20 5.5 18.5S2.5 15 2.5 12S3.5 7.5 5.5 5.5S9 2.5 12 2.5Z',
    ),
    path('M12 6.5C15.5 6.5 17.5 9 17.5 12S15.5 17.5 12 17.5S6.5 15 6.5 12S8.5 6.5 12 6.5Z'),
    path('M12 6.5Q14.5 4 18.5 5.5M17.5 12Q20 14 18.5 18.5M12 17.5Q9.5 20 5.5 18.5M6.5 12Q4 10 5.5 5.5'),
    round(10.5, 11, 1, p),
    round(14, 12, 1, p),
    dot(11.5, 14),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'mille-feuille': P(6, ['press'], press([0, 3, 4, 5], [12, 4.5], 1)),
  clafoutis: P(6, ['pop'], pop([1, 3], [8.25, 8], 0.1)),
  'tarte-tatin': P(5, ['swing'], swing(ALL, [12, 12.5], 6)),
  galette: P(6, ['pop'], pop([3, 4, 5], [12.25, 12.25], 0.15)),
}
