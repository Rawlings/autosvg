// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'urine-bag': 'medical',
  'urine-sample-cup': 'medical',
  'kidney-stone': 'medical',
  'urinary-tract': 'medical',
  'urinal-bottle': 'medical',
  'kidney-dish': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'urine-bag': (p) => [
    rect(4.5, 7, 13, 12, R(3, p, 6)),
    path('M11 7L11 5.5C11 3.7 12.2 2.5 14 2.5L20.5 2.5'),
    path('M4.5 11L8 11'),
    path('M4.5 15L8 15'),
    path('M11 19L11 21.5M9 21.5L13 21.5'),
  ],
  'urine-sample-cup': (p) => [
    rect(5, 3, 14, 4.5, R(1.5, p, 2.25)),
    path('M6.5 7.5V18.5C6.5 20 7.5 21 9 21h6c1.5 0 2.5-1 2.5-2.5V7.5'),
    path('M6.5 13.5c2-1.3 3.5-1.3 5.5 0s3.5 1.3 5.5 0'),
  ],
  'kidney-stone': () => [
    path('M10 3C5.5 3 3.5 7 3.5 12s2 9 6.5 9c3 0 5-1.8 5-4 0-1.8-2.5-2.5-2.5-5s2.5-3.2 2.5-5c0-2.2-2-4-5-4z'),
    path('M6.5 9L8.5 7.5L10 9.5L9 11.5L7 11Z'),
    path('M12.5 12L17 12C19 12 20 13.2 20 15L20 21'),
  ],
  'urinary-tract': (p) => [
    path('M7 3C4.5 3 3 5 3 7.5S4.5 12 7 12C8.5 12 9.5 11.2 9.5 10S8.5 8.8 8.5 7.5S9.5 6 9.5 5S8.5 3 7 3Z'),
    path(
      'M17 3C19.5 3 21 5 21 7.5S19.5 12 17 12C15.5 12 14.5 11.2 14.5 10S15.5 8.8 15.5 7.5S14.5 6 14.5 5S15.5 3 17 3Z',
    ),
    path('M8.5 8C11.5 9 9.5 13 10.2 15M15.5 8C12.5 9 14.5 13 13.8 15'),
    round(12, 18, 3.5, p),
  ],
  'urinal-bottle': () => [
    path(
      'M3.5 12C3.5 10.5 4.5 9.5 6 9.5L11 9.5L15.5 5L20 9.5L17.5 12C19 13 20 14.2 20 16L20 18.5C20 20 19 21 17.5 21L6 21C4.5 21 3.5 20 3.5 18.5Z',
    ),
    path('M14 3.5L21.5 11'),
    path('M6 9.5L6 8C6 4.5 11 4.5 11 8L11 9.5'),
    path('M3.5 15.5L20 15.5'),
  ],
  'kidney-dish': () => [
    path('M3 9C3 6.5 5.5 5 8 5C10 5 10.5 6.8 12 6.8S14 5 16 5C18.5 5 21 6.5 21 9C21 12.5 17 15 12 15S3 12.5 3 9Z'),
    path('M3 9L3 13C3 16.5 7 19 12 19S21 16.5 21 13L21 9'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'urine-bag': P(5, ['swing'], swing(ALL, [12.5, 2.5], 6)),
  'urine-sample-cup': P(3, ['lift'], lift(0, [12, 5.25], 1)),
  'kidney-stone': P(3, ['rattle'], rattle(1, [8.25, 9.5], 1)),
  'urinary-tract': P(4, ['pop'], pop(3, [12, 18], 0.12)),
  'urinal-bottle': P(4, ['swing'], swing(ALL, [12.5, 21], 6)),
  'kidney-dish': P(2, ['rattle'], rattle(ALL, [12, 12], 0.8)),
}
