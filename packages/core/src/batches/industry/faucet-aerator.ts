// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, pop, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'faucet-aerator': 'industry',
  'o-ring': 'industry',
  gasket: 'industry',
  'hose-clamp': 'industry',
  'water-softener': 'industry',
  'water-filter-housing': 'industry',
  'sump-pump': 'industry',
  'submersible-pump': 'industry',
  'circulator-pump': 'industry',
  'expansion-tank': 'industry',
  'tankless-water-heater': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'faucet-aerator': (p) => [
    path('M2.5 3L10.5 3C16.5 3 20 5.5 20 10'),
    path('M2.5 8.5L9.5 8.5C11 8.5 12 9 12 10'),
    rect(10.5, 10, 11, 4.5, R(1, p, 2.25)),
    path('M14 10L14 14.5M18 10L18 14.5'),
    round(14, 18, 1.5, p),
    round(19, 18.5, 1.5, p),
    round(16, 21, 0.5, p),
  ],
  'o-ring': () => [
    path(
      'M3.07 15.25C1.84 11.87 4.89 7.67 9.78 5.89S19.7 5.37 20.93 8.75S19.11 16.33 14.22 18.11S4.3 18.63 3.07 15.25Z',
    ),
    path(
      'M6.49 12.94C5.91 11.34 7.81 9.27 10.63 8.24S16.24 7.58 16.83 9.18S15.5 12.85 12.68 13.88S7.07 14.54 6.49 12.94Z',
    ),
    path('M7.22 16.4C9 16.92 11.09 16.8 13.44 15.95'),
  ],
  gasket: (p) => [
    path(
      'M12 2.5C15 2.5 16 5 17.5 6.5S21.5 9 21.5 12S19 16 17.5 17.5S15 21.5 12 21.5S8 19 6.5 17.5S2.5 15 2.5 12S5 8 6.5 6.5S9 2.5 12 2.5Z',
    ),
    round(12, 12, 4.5, p),
    dot(12, 5.5),
    dot(18.5, 12),
    dot(12, 18.5),
    dot(5.5, 12),
  ],
  'hose-clamp': (p) => [
    round(11, 13, 8, p),
    round(11, 13, 5.5, p),
    rect(12, 3, 8, 5, R(1, p, 2.5)),
    path('M15 3L15 8'),
    path('M17.5 3L17.5 8'),
  ],
  'water-softener': (p) => [
    rect(3, 6, 8, 15.5, R(3, p, 4)),
    rect(13, 9, 8, 12.5, R(1.5, p, 4)),
    path('M7 6L7 3.5L17 3.5L17 9'),
    path('M3 10L11 10'),
    path('M13 13L21 13'),
  ],
  'water-filter-housing': (p) => [
    rect(5, 3, 14, 5, R(1.5, p, 2.5)),
    path('M7 8L7 18.5C7 20.5 8.5 21.5 10 21.5L14 21.5C15.5 21.5 17 20.5 17 18.5L17 8'),
    path('M2.5 5.5L5 5.5'),
    path('M19 5.5L21.5 5.5'),
    path('M12 11C12 11 9.5 14 9.5 15.5A2.5 2.5 0 0 0 14.5 15.5C14.5 14 12 11 12 11Z'),
  ],
  'sump-pump': () => [
    path('M2.5 8L2.5 21.5L21.5 21.5L21.5 8'),
    path('M7 19L7 15C7 12.5 9 11 12 11S17 12.5 17 15L17 19Z'),
    path('M12 11L12 2.5'),
    path('M5 15C5.8 14.2 6.4 14.2 7 15'),
    path('M17 15C17.8 14.2 18.4 14.2 19 15'),
  ],
  'submersible-pump': (p) => [
    rect(8.5, 8, 7, 13.5, R(2, p, 3.5)),
    path('M8.5 15L15.5 15'),
    path('M10.5 17L10.5 19.5M13.5 17L13.5 19.5'),
    path('M10 8L10 2.5M13 8L13 2.5'),
    path('M14.39 8.21C14.5 4.5 19 6 19 2.5'),
    path('M2.5 6C3.7 5 5.1 5 6.3 6S8.8 7 10 6'),
    path('M13 6C14.4 5 15.8 5 17.2 6S20.1 7 21.5 6'),
  ],
  'circulator-pump': (p) => [
    round(12, 14, 6, p),
    round(12, 14, 2, p),
    rect(2.5, 10.5, 3.5, 7, R(1, p, 1.75)),
    rect(18, 10.5, 3.5, 7, R(1, p, 1.75)),
    rect(9, 4.5, 6, 3.5, R(1, p, 1.75)),
  ],
  'expansion-tank': (p) => [
    path('M2.5 2.5L21.5 2.5'),
    path('M2.5 6L10.5 6L10.5 9'),
    path('M13.5 9L13.5 6L21.5 6'),
    rect(6, 9, 12, 12.5, R(5, p, 6)),
    path('M6 15.5C8 13.7 10 13.7 12 15.5S16 17.3 18 15.5'),
  ],
  'tankless-water-heater': (p) => [
    rect(5, 2.5, 14, 15, R(2, p, 7)),
    path(
      'M12.5 5.5C12.5 8 15 9 15 11.5C15 13.3 13.7 14.5 12 14.5S9 13.3 9 11.5C9 10.5 9.4 9.7 10 9.2C10.2 10 10.7 10.5 11.3 10.5C11 8.5 11 7 12.5 5.5Z',
    ),
    path('M8 17.5L8 21.5'),
    path('M12 17.5L12 21.5'),
    path('M16 17.5L16 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'faucet-aerator': P(7, ['stagger'], ...stagger([4, 5, 6], { x: 0, y: 1 })),
  'o-ring': P(3, ['pop'], pop(ALL, [12, 12], 0.1)),
  gasket: P(6, ['press'], press(ALL, [12, 12], 1)),
  'hose-clamp': P(5, ['swing'], swing(ALL, [11, 13], 10)),
  'water-softener': P(5, ['press'], press(ALL, [12, 21.5], 1)),
  'water-filter-housing': P(5, ['rattle'], rattle(ALL, [12, 3], 0.8)),
  'sump-pump': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'submersible-pump': P(7, ['rattle'], rattle([0, 1, 2], [12, 21.5], 0.8)),
  'circulator-pump': P(5, ['swing'], swing([0, 1], [12, 14], 30)),
  'expansion-tank': P(5, ['press'], press([3, 4], [12, 9], 1)),
  'tankless-water-heater': P(5, ['flicker'], flicker(1, [12, 14.5])),
}
