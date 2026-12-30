// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, press, rattle, swing, wave } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'yarn-cone': 'fashion',
  'yarn-skein': 'fashion',
  bobbin: 'fashion',
  'spinning-wheel': 'fashion',
  'drop-spindle': 'fashion',
  'hand-loom': 'fashion',
  'weaving-shuttle': 'fashion',
  'heddle-reed': 'fashion',
  'industrial-loom': 'fashion',
  'knitting-machine': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'yarn-cone': (p) => [
    path('M9 5h6l3 13H6z'),
    rect(10, 2.5, 4, 2.5, R(0.5, p, 1.25)),
    rect(4, 18, 16, 3, R(1.5, p, 1.5)),
    path('M7.74 10.44L16.55 11.72'),
    path('M7 14L17.47 15.69'),
  ],
  'yarn-skein': (p) => [
    path('M9 7C5.5 5.5 2.5 8 2.5 12S5.5 18.5 9 17'),
    path('M15 7C18.5 5.5 21.5 8 21.5 12S18.5 18.5 15 17'),
    rect(9, 5, 6, 14, R(1.5, p, 3)),
    path('M2.8 9.94L9 11M3 14.5L9 14'),
    path('M15 10L21 9.5M15 13L21.2 14.06'),
  ],
  bobbin: (p) => [
    rect(4, 3.5, 13, 3, R(1, p, 1.5)),
    rect(4, 17.5, 13, 3, R(1, p, 1.5)),
    path('M6.5 6.5L6.5 17.5M14.5 6.5L14.5 17.5'),
    path('M6.5 10L14.5 12M6.5 13.5L14.5 15.5'),
    path('M14.5 12C18 12 17.5 17 20.5 18'),
  ],
  'spinning-wheel': (p) => [
    round(9, 9.5, 6, p),
    path('M9 3.5L9 15.5M3 9.5L15 9.5'),
    path('M3.5 17.5L21.5 17.5'),
    path('M6.5 17.5L5 21M18.5 17.5L20 21'),
    round(19, 10.5, 2, p),
    path('M19 12.5L19 17.5M9 3.5L19 8.5'),
  ],
  'drop-spindle': (p) => [
    path('M12 2.5L12 21.5'),
    rect(4.5, 5, 15, 3, R(1.5, p, 1.5)),
    path('M12 10.5C15 11.5 15.8 13.2 15.8 15S14 18 12 19.5C10 18 8.2 16.8 8.2 15S9 11.5 12 10.5Z'),
    path('M12 2.5L14 2.5L14 5'),
  ],
  'hand-loom': (p) => [
    rect(4, 3, 16, 18, R(2, p, 8)),
    path('M8 3v18M12 3v18M16 3v18'),
    path('M4 10C5.5 8 6.5 8 8 10S10.5 12 12 10S14.5 8 16 10S18.5 12 20 10'),
    path('M4 15C5.5 17 6.5 17 8 15S10.5 13 12 15S14.5 17 16 15S18.5 13 20 15'),
  ],
  'weaving-shuttle': (p) => [
    path('M2.5 9C6 4 18 4 21.5 9C18 14 6 14 2.5 9Z'),
    rect(8, 7.5, 8, 3, R(1.5, p, 1.5)),
    path('M12 10.5C12 14.5 15 13.5 16.5 16S19 18.5 20.5 18'),
  ],
  'heddle-reed': (p) => [
    rect(2.5, 4, 19, 3.5, R(1, p, 1.75)),
    rect(2.5, 16.5, 19, 3.5, R(1, p, 1.75)),
    path('M7 7.5L7 10.5M7 13.5L7 16.5M12 7.5L12 10.5M12 13.5L12 16.5M17 7.5L17 10.5M17 13.5L17 16.5'),
    round(7, 12, 1.5, p),
    round(12, 12, 1.5, p),
    round(17, 12, 1.5, p),
  ],
  'industrial-loom': (p) => [
    rect(2.5, 4, 3, 17, R(1, p, 1.5)),
    rect(18.5, 4, 3, 17, R(1, p, 1.5)),
    rect(5.5, 6, 13, 3, R(0.5, p, 1.5)),
    path('M9 9v6M12 9v6M15 9v6'),
    rect(5.5, 15, 13, 3.5, R(1.5, p, 1.75)),
  ],
  'knitting-machine': (p) => [
    rect(2.5, 8, 19, 3.5, R(1, p, 1.75)),
    path('M5 8L5 4.5M9.5 8L9.5 4.5M14.5 8L14.5 4.5M19 8L19 4.5'),
    path('M5 11.5L5 20L19 20L19 11.5'),
    path('M8 14L10 16.5L12 14L14 16.5L16 14'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'yarn-cone': P(5, ['spin'], rattle([0, 3, 4], [12, 11.5], 0.8), on(1, [12, 5], wave(1, { n: 2, r: 8 }))),
  'yarn-skein': P(5, ['twist'], swing(ALL, [12, 12], 10)),
  bobbin: P(5, ['wind'], swing(ALL, [12.25, 12], 10), on(4, [14.5, 12], wave(1, { n: 2, r: 6 }))),
  'spinning-wheel': P(6, ['spin'], swing(1, [9, 9.5], 45)),
  'drop-spindle': P(4, ['spin'], rattle(ALL, [12, 12], 0.8), swing(ALL, [12, 2.5], 6)),
  'hand-loom': P(4, ['weave'], rattle(2, [12, 10], 1), rattle(3, [12, 15], -1)),
  'weaving-shuttle': P(3, ['glide'], rattle(ALL, [12, 11.76], 1.5), on(2, [12, 10.5], wave(1, { n: 2, r: 5 }))),
  'heddle-reed': P(6, ['beat'], press([0, 2, 3, 4, 5], [12, 4], 1)),
  'industrial-loom': P(5, ['weave'], rattle(2, [12, 7.5], 1), rattle(3, [12, 12], 0.8)),
  'knitting-machine': P(4, ['slide'], rattle(1, [12, 6.25], 1.2), rattle(3, [12, 15.25], 0.8)),
}
