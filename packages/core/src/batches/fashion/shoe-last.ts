// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, rattle, swing, wave } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'shoe-last': 'fashion',
  'cobbler-hammer': 'fashion',
  'felt-roll': 'fashion',
  'dye-vat': 'fashion',
  'carding-brush': 'fashion',
  'swift-winder': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'shoe-last': (p) => [
    path(
      'M13.5 4L19.5 4C19.5 8 21.5 10 21.5 15C21.5 18.5 20 20 17.5 20L7.5 20C4.5 20 3 19 3 17S5 14 8 13S12 10.5 12.8 8Z',
    ),
    round(16.5, 7.5, 1, p),
    path('M3.04 17.52C7.2 18.5 15.2 18 21.45 16.02'),
  ],
  'cobbler-hammer': (p) => [
    rect(2.5, 3, 4, 7, R(1.5, p, 2)),
    path('M6.5 4L14 4C17.5 4 20 6.5 21.5 10.5C19 8 17 8.5 14 8.5L6.5 8.5'),
    rect(8.5, 8.5, 4, 13, R(2, p, 2)),
  ],
  'felt-roll': () => [
    path('M5 6C5 4 8 2.5 12 2.5S19 4 19 6S16 9.5 12 9.5S5 8 5 6Z'),
    path('M5 6L5 18C5 20 8 21.5 12 21.5S19 20 19 18L19 6'),
    path('M9 6.5C9.5 4.5 15 4.5 15 6.5C15 7.5 12.5 7.7 12 6.5'),
  ],
  'dye-vat': () => [
    path('M3.5 10L8 10M16 10L20.5 10'),
    path('M3.5 10L5 19C5.3 20.5 6 21.5 7.5 21.5L16.5 21.5C18 21.5 18.7 20.5 19 19L20.5 10'),
    path('M4 3.5L20 3.5'),
    path('M8 3.5L8 14.5C8 16 9 16.5 10 16.5L14 16.5C15 16.5 16 16 16 14.5L16 3.5'),
  ],
  'carding-brush': (p) => [
    rect(2.5, 7, 13, 4.5, R(1.5, p, 2.25)),
    path('M15.5 9.2L21.5 9.2'),
    path('M5 11.5L3.5 16.5M8 11.5L6.5 16.5M11 11.5L9.5 16.5M14 11.5L12.5 16.5'),
  ],
  'swift-winder': () => [
    path('M3 4.5L7.5 12.5L12 4.5L16.5 12.5L21 4.5'),
    path('M3 12.5L7.5 4.5L12 12.5L16.5 4.5L21 12.5'),
    path('M12 12.5L12 19.5'),
    path('M7 19.5L17 19.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'shoe-last': P(3, ['turn'], swing(ALL, [12.25, 12], 8)),
  'cobbler-hammer': P(3, ['tap'], swing(ALL, [10.5, 15], -10)),
  'felt-roll': P(3, ['roll'], rattle(ALL, [12, 21.5], 1), swing(2, [12, 6], 20)),
  'dye-vat': P(4, ['dip'], lift([2, 3], [12, 10], 1.5), rattle(1, [12, 21.5], 0.8)),
  'carding-brush': P(3, ['comb'], rattle(ALL, [12, 11.75], 1.2), on(2, [9, 11.5], wave(1, { n: 2, r: 5 }))),
  'swift-winder': P(4, ['spin'], rattle(0, [12, 8.5], 0.8), rattle(1, [12, 8.5], -1)),
}
