// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  bobotie: 'food',
  'plantain-chips': 'food',
  arepa: 'food',
  'ceviche-glass': 'food',
  alfajor: 'food',
  brigadeiro: 'food',
  'feijoada-pot': 'food',
  'pao-de-queijo': 'food',
  poutine: 'food',
  'poke-bowl': 'food',
}

export const recipes: Record<string, Recipe> = {
  bobotie: () => [
    path('M3 13L21 13L21 17A3 3 0 0 1 18 20L6 20A3 3 0 0 1 3 17Z'),
    path('M5 13C5 9.5 19 9.5 19 13'),
    path('M11 10.5C11 7 13.5 4.5 17 4.5C17 8 14.5 10.5 11 10.5Z'),
    path('M11 10.5L14.5 7'),
    path('M7 16.5L9 16.5'),
  ],
  'plantain-chips': () => [
    path('M2.5 8C2.5 5 5 2.5 8 2.5C11.5 2.5 15 9 13 11.5S2.5 12 2.5 8Z'),
    path('M12.5 17C10.5 14.5 14 8 17.5 8C20.5 8 21.5 10.5 21.5 13.5C21.5 17.5 14.5 19.5 12.5 17Z'),
    path('M3 15C5 13.5 11.5 15 11.5 18C11.5 20 10 21.5 7.5 21.5C4 21.5 1.5 16 3 15Z'),
    path('M6.5 6.5L9.5 8.5'),
    path('M16 15.5L18 12.5'),
    path('M5.5 17.5L8 18.5'),
  ],
  arepa: () => [
    path('M2.5 10C6.5 13.5 17.5 13.5 21.5 10C22.5 16 18.5 21 12 21S1.5 16 2.5 10Z'),
    path('M5.12 11.5C4 8 6 6 8.5 7C9 3.5 13.5 2.5 15 5.5C17.5 4 20.5 7 18.88 11.5'),
    path('M6.5 15.5L8 17'),
    path('M11 16.5L12.8 18.5'),
    path('M16 15.5L17.5 17'),
  ],
  'ceviche-glass': (p) => [
    path('M4 6L20 6C20 11 16.5 14.5 12 14.5S4 11 4 6Z'),
    path('M12 14.5L12 20.5'),
    path('M8 20.5L16 20.5'),
    round(17.5, 5.5, 3, p),
    path('M8 6C8 4 11 3 12 6'),
    path('M8 9.5L9.5 10'),
    path('M13 10L14.5 9'),
  ],
  alfajor: () => [
    path('M4.5 9C4.5 7 8 5.5 12 5.5S19.5 7 19.5 9Z'),
    path('M5 9C3.5 9 3.5 12 5 12S3.5 15 5 15L19 15C20.5 15 17.5 12 19 12S20.5 9 19 9Z'),
    path('M4.5 15L19.5 15C19.5 17 16 18.5 12 18.5S4.5 17 4.5 15Z'),
  ],
  brigadeiro: () => [
    path('M6.5 14C3.5 9 6.5 3.5 12 3.5S20.5 9 17.5 14'),
    path('M4.5 14L19.5 14L17.5 20A1.5 1.5 0 0 1 16 21L8 21A1.5 1.5 0 0 1 6.5 20Z'),
    path('M9 7.5L10 8.5'),
    path('M14 6.5L13 8'),
    path('M15 10.5L14 11.5'),
    path('M9.5 11.5L8.5 12'),
    path('M12 16.5L12 18.5'),
  ],
  'feijoada-pot': () => [
    path('M5 11L19 11C21.5 14 21 20 15.5 21L8.5 21C3 20 2.5 14 5 11Z'),
    path('M3.5 11L20.5 11'),
    path('M7.5 11C7.5 9 10 8 11 9.5C12 7.5 15 8 15 11'),
    path('M16 11L20.5 3.5'),
    path('M7 6C6 4.5 8 4 7 2.5'),
    path('M12 6C11 4.5 13 4 12 2.5'),
    path('M8 15.5C9 14.5 10.5 15 10 16.3S7.5 17 8 15.5Z'),
    path('M13.5 17C14.5 16 16 16.5 15.5 17.8S13 18.5 13.5 17Z'),
  ],
  'pao-de-queijo': (p) => [
    round(7, 16.5, 4.5, p),
    round(17, 16.5, 4.5, p),
    path('M7.5 11C6 7 8 3.5 12 3.5S18 7 16.5 11'),
    dot(10.5, 7.5),
    dot(14, 8.5),
    dot(6, 16),
    dot(18, 17.5),
  ],
  poutine: () => [
    path('M3 13.5L21 13.5L19 19.5A2 2 0 0 1 17.1 21L6.9 21A2 2 0 0 1 5 19.5Z'),
    path('M4.5 13.5L3 7L5.5 6.2L8 13.5'),
    path('M9.5 13.5L9.5 4L12.5 4L12.5 13.5'),
    path('M15 13.5L17 5L19.5 5.8L18 13.5'),
    path('M5.5 10.5C7 8 9 9 10 10.5S12 13.5 13.5 11.5S15.5 9 16.5 10.5S18.5 11.5 18.6 10.5'),
  ],
  'poke-bowl': (p) => [
    path('M3 11.5L21 11.5C21 17 17 21 12 21S3 17 3 11.5Z'),
    rect(5.5, 7, 4, 4.5, R(1, p, 2)),
    path('M9.5 11.5C9.5 6.5 14 5.5 15.16 7.73'),
    path('M13 11.5C13 8 16 6.5 19 8L18 11.5'),
    path('M13.72 6.93L18 2.5'),
    path('M16.52 7.42L21 4'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  bobotie: P(5, ['lift'], lift([2, 3], [11, 10.5], 1)),
  'plantain-chips': P(6, ['rattle'], rattle(ALL, [12, 12], 1)),
  arepa: P(5, ['press'], press(1, [12.07, 11.5], 1)),
  'ceviche-glass': P(7, ['pop'], pop(3, [17.5, 5.5], 0.12)),
  alfajor: P(3, ['press'], press(0, [12, 9], 1)),
  brigadeiro: P(7, ['pop'], pop([0, 2, 3, 4, 5], [12, 14], 0.1)),
  'feijoada-pot': P(8, ['boil'], rattle([4, 5], [9.5, 6], 0.8)),
  'pao-de-queijo': P(7, ['pop'], pop([2, 3, 4], [12, 11], 0.1)),
  poutine: P(5, ['pop'], lift([1, 2, 3], [11.25, 13.5], 1)),
  'poke-bowl': P(6, ['lift'], lift([4, 5], [17.36, 7.42], 1)),
}
