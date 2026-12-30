// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'seafood-platter': 'food',
  surimi: 'food',
  'anchovy-tin': 'food',
}

export const recipes: Record<string, Recipe> = {
  'seafood-platter': () => [
    path('M2.5 15L21.5 15'),
    path('M4 15C4.5 18 7.5 19.5 12 19.5S19.5 18 20 15'),
    path('M7.5 15L3 8C4 3.5 11 3.5 12 8Z'),
    path('M7.5 15L7.5 7.5'),
    path('M13.5 15C12 10.5 14 6.5 17.5 6.5S22 10.5 19.5 15M16.5 15C15.5 12 17 10 18.5 11'),
  ],
  surimi: () => [
    path(
      'M12 3Q14.5 2.5 15.8 5Q18.5 5 19 8Q21.5 9.5 20.5 12Q21.5 14.5 19 16Q18.5 19 15.8 19Q14.5 21.5 12 21Q9.5 21.5 8.2 19Q5.5 19 5 16Q2.5 14.5 3.5 12Q2.5 9.5 5 8Q5.5 5 8.2 5Q9.5 2.5 12 3Z',
    ),
    path('M12 12C12 10.5 14.5 10.5 14.5 12.5S13 16 10.5 15S7.5 10.5 10 8.5S17 7.5 17 11.5'),
  ],
  'anchovy-tin': (p) => [
    rect(2.5, 5, 19, 14, R(4, p, 7)),
    path('M6 9.5C8 7.5 12.5 7.5 14.5 9.5C12.5 11.5 8 11.5 6 9.5ZM14.5 9.5L17.5 7.7L17.5 11.3Z'),
    path('M18 14.5C16 12.5 11.5 12.5 9.5 14.5C11.5 16.5 16 16.5 18 14.5ZM9.5 14.5L6.5 12.7L6.5 16.3Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'seafood-platter': P(5, ['boil'], rattle(ALL, [12, 19.5], 0.8)),
  surimi: P(2, ['swing'], swing(ALL, [12, 12], 20)),
  'anchovy-tin': P(3, ['rattle'], rattle(1, [11.75, 9.5], 0.9), rattle(2, [12.25, 14.5], -0.9)),
}
