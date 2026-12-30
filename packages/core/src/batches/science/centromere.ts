// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  centromere: 'science',
  'codon-wheel': 'science',
  'dna-ladder-gel': 'science',
  'punnett-square': 'science',
  'gene-chip': 'science',
}

export const recipes: Record<string, Recipe> = {
  centromere: (p) => [
    path(
      'M9 12L4.5 6C3.5 4 6 2.5 7.5 4L12 9L16.5 4C18 2.5 20.5 4 19.5 6L15 12L19.5 18C20.5 20 18 21.5 16.5 20L12 15L7.5 20C6 21.5 3.5 20 4.5 18Z',
    ),
    round(12, 12, 1, p),
  ],
  'codon-wheel': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 5, p),
    path(
      'M12 2.5L12 7M12 17L12 21.5M2.5 12L7 12M17 12L21.5 12M5.3 5.3L8.5 8.5M15.5 15.5L18.7 18.7M18.7 5.3L15.5 8.5M8.5 15.5L5.3 18.7',
    ),
    path('M12 7v10M7 12h10'),
  ],
  'dna-ladder-gel': (p) => [
    rect(4, 3, 16, 18, R(2, p, 8)),
    path('M7 7L9.5 7M11 7L13 7M14.5 7L17 7'),
    path('M7 11L9.5 11M14.5 12.5L17 12.5'),
    path('M11 14L13 14M7 16L9.5 16M14.5 17L17 17'),
  ],
  'punnett-square': (p) => [
    rect(8, 8, 13, 13, R(1.5, p, 6.5)),
    path('M14.5 8L14.5 21M8 14.5L21 14.5'),
    round(11.5, 4, 1, p),
    round(18, 4, 1, p),
    round(4, 11.5, 1, p),
    round(4, 18, 1, p),
  ],
  'gene-chip': (p) => [
    rect(4.5, 2.5, 15, 19, R(2.5, p, 7.5)),
    path('M9 6L15 6'),
    rect(7.5, 9.5, 9, 9, R(0.5, p, 4.5)),
    path('M10.5 9.5L10.5 18.5M13.5 9.5L13.5 18.5M7.5 12.5L16.5 12.5M7.5 15.5L16.5 15.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  centromere: P(2, ['pulse'], pop(1, [12, 12], 0.3)),
  'codon-wheel': P(4, ['swing'], swing(ALL, [12, 12], 12)),
  'dna-ladder-gel': P(4, ['lift'], lift(2, [12, 11.75], 1)),
  'punnett-square': P(6, ['pulse'], pop([2, 3, 4, 5], [11, 11], 0.2)),
  'gene-chip': P(4, ['flicker'], flicker(3, [12, 14])),
}
