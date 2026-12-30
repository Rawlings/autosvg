// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ear-plugs': 'health',
  'behind-ear-hearing-aid': 'health',
  'hearing-aid-battery': 'health',
  'hearing-loop-ear': 'health',
  'throat-lozenge': 'health',
  'neti-pot': 'health',
}

export const recipes: Record<string, Recipe> = {
  'ear-plugs': () => [
    path('M4 11L4 6.5C4 2 10 2 10 6.5L10 11Z'),
    path('M14 11L14 6.5C14 2 20 2 20 6.5L20 11Z'),
    path('M7 11C7 17 9 20.5 12 20.5S17 17 17 11'),
  ],
  'behind-ear-hearing-aid': () => [
    path('M14 7.5C18.5 7.5 21 11 20.5 15.5C20 19.5 18 21.5 16 21.5S13.5 19.5 14.5 17S14.5 13 13 11.5S12.5 7.5 14 7.5Z'),
    path('M14 7.5C14 4.5 12 2.5 9.5 2.5S5 4.5 5 7.5L5 13.21'),
    path('M3.5 17C3.5 11.5 9.5 11.5 9.5 15.5C9.5 18.5 3.5 20 3.5 17Z'),
    path('M17 12L17.5 15'),
  ],
  'hearing-aid-battery': (p) => [
    round(9.5, 12, 7, p),
    path('M16 9.5L20 9.5A1.5 1.5 0 0 1 21.5 11L21.5 13A1.5 1.5 0 0 1 20 14.5L16 14.5'),
    path('M7 12L12 12'),
    path('M9.5 9.5L9.5 14.5'),
  ],
  'hearing-loop-ear': () => [
    path('M5 8A5.5 5.5 0 0 1 16 8C16 11 14 12 13 13.5S12.5 16.5 11.5 18.5S9 21 7.5 20.5S5.5 19 5 18'),
    path('M8.5 8A2 2 0 0 1 12.5 8C12.5 9 11.5 9.5 10.6 10.61'),
    path('M2.5 18L19.5 2.5'),
    path('M15 16.5L21.5 16.5M18.25 16.5L18.25 21.5'),
  ],
  'throat-lozenge': (p) => [
    round(12, 12, 5.5, p),
    path('M6.5 12L2.5 8.5L2.5 15.5Z'),
    path('M17.5 12L21.5 8.5L21.5 15.5Z'),
    path('M9.5 10.5C10 9.5 10.5 9 11.5 8.5'),
  ],
  'neti-pot': () => [
    path('M4 11L15.5 11C15.5 16.5 13 19.5 9.75 19.5S4 16.5 4 11Z'),
    path('M14.94 15.04C18.3 14 18.3 9 21.5 6.5L19 5C17.5 7.5 17.5 10 15.49 11.51'),
    path('M4.12 13.02C1.8 13 1.8 17 5.37 16.88'),
    path('M7.36 19.5L12.14 19.5'),
    path('M6.5 11C6.5 7.5 13 7.5 13 11'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ear-plugs': P(3, ['pop'], pop([0, 1], [12, 7.06], 0.1)),
  'behind-ear-hearing-aid': P(4, ['lift'], lift(ALL, [12.03, 12], 0.8)),
  'hearing-aid-battery': P(4, ['pop'], pop(ALL, [12, 12], 0.08)),
  'hearing-loop-ear': P(4, ['rattle'], rattle([0, 1], [10.5, 11.59], 0.8)),
  'throat-lozenge': P(4, ['rattle'], rattle(ALL, [12, 12], 1)),
  'neti-pot': P(5, ['swing'], swing(ALL, [12.01, 19.5], 5)),
}
