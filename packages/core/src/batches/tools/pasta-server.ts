// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pasta-server': 'tools',
  'gnocchi-board': 'tools',
  'bamboo-mat': 'tools',
  'noren-curtain': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'pasta-server': (p) => [
    path('M6.5 3L9 6L12 3L15 6L17.5 3L17.5 10.5C17.5 13.5 15 15.5 12 15.5S6.5 13.5 6.5 10.5Z'),
    round(12, 10.5, 2, p),
    path('M12 15.5L12 21.5'),
  ],
  'gnocchi-board': (p) => [
    rect(3.5, 2.5, 11, 13, R(3, p, 5.5)),
    path('M6.5 6.5L11.5 6.5'),
    path('M6.5 9L11.5 9'),
    path('M6.5 11.5L11.5 11.5'),
    rect(7.5, 15.5, 3, 6, R(1.5, p, 1.5)),
    rect(15, 16.5, 6, 4.5, R(2.2, p, 2.25)),
  ],
  'bamboo-mat': (p) => [
    rect(3, 4, 18, 4.5, R(2.2, p, 2.25)),
    path('M4 8.23L4 20L20 20L20 8.23'),
    path('M4 12.5L20 12.5'),
    path('M4 16.2L20 16.2'),
    path('M9 8.5L9 20'),
    path('M15 8.5L15 20'),
  ],
  'noren-curtain': (p) => [
    path('M2.5 5L21.5 5'),
    path('M4 5L4 18.5L20 18.5L20 5'),
    path('M8 9L8 18.5'),
    path('M16 9L16 18.5'),
    round(12, 11.5, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pasta-server': P(3, ['swing'], swing(ALL, [12, 21.5], 6)),
  'gnocchi-board': P(6, ['rattle'], rattle(5, [18, 18.75], 0.8)),
  'bamboo-mat': P(6, ['swing'], swing(0, [12, 6.25], 10)),
  'noren-curtain': P(5, ['swing'], swing([1, 2, 3, 4], [12, 5], 4)),
}
