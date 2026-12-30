// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'inhaler-spacer': 'medical',
  'diaphragm-muscle': 'medical',
  'chest-x-ray-film': 'medical',
  'suction-pump': 'medical',
  'ambu-bag': 'medical',
  'incentive-spirometer': 'medical',
  'rib-lungs-model': 'medical',
  'oxygen-mask': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'inhaler-spacer': (p) => [
    rect(6, 11.5, 10.5, 8.5, R(3.5, p, 4.25)),
    rect(2.5, 13.5, 3.5, 4.5, R(1, p, 1.75)),
    path('M16.04 13L18 13L18 7.5A1 1 0 0 1 19 6.5L20.5 6.5A1 1 0 0 1 21.5 7.5L21.5 20L16.5 20'),
    pline(
      [
        [18.5, 6.61],
        [18.5, 4],
        [21, 4],
        [21, 6.61],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M10 15.75L12.5 15.75'),
  ],
  'diaphragm-muscle': () => [
    path('M2.5 20.5C3.5 15.5 7.5 13 12 15.5C16.5 13 20.5 15.5 21.5 20.5'),
    path('M9.5 11C7 11 5 11.5 3.5 13C3 9 5.5 4 7.5 3.5S9.5 6 9.5 11Z'),
    path('M14.5 11C17 11 19 11.5 20.5 13C21 9 18.5 4 16.5 3.5S14.5 6 14.5 11Z'),
    path('M12 2.5L12 11.5'),
  ],
  'chest-x-ray-film': (p) => [
    rect(3.5, 2.5, 17, 19, R(2, p, 8.5)),
    path('M12 5.5L12 18.5'),
    path('M12 8C8 6.5 6 8.5 6.5 11M12 8C16 6.5 18 8.5 17.5 11'),
    path('M12 12C8 10.5 6 12.5 6.5 15M12 12C16 10.5 18 12.5 17.5 15'),
    path('M12 16c-3-1-5 0-5 2M12 16c3-1 5 0 5 2'),
  ],
  'suction-pump': (p) => [
    rect(3, 8.5, 8, 13, R(2, p, 4)),
    rect(4.5, 5.5, 5, 3, R(0.5, p, 1.5)),
    rect(13.5, 11.5, 8, 10, R(2, p, 4)),
    round(17.5, 15, 1.5, p),
    path('M16 18.5L19 18.5'),
    path('M7 5.5C7 1 17.5 2 17.5 6L17.5 11.5'),
    path('M3 16L11 16'),
  ],
  'ambu-bag': (p) => [
    path('M6 10C7 6 9.5 4.5 12.5 4.5S18 6 19 10C18 14 15.5 15.5 12.5 15.5S7 14 6 10Z'),
    rect(2.5, 8, 3.5, 4, R(0.5, p, 1.75)),
    rect(19, 8, 2.5, 4, R(0.5, p, 1.25)),
    path('M20.2 12L20.2 14C20.2 19 16.2 20 12.2 18.5'),
    path('M10.5 4.77C9 8 9 12 10.5 15.23M14.5 5C16 8 16 12 14.5 15.23'),
  ],
  'incentive-spirometer': (p) => [
    rect(4, 3, 9, 16, R(2, p, 4.5)),
    path('M3 21.5L14 21.5'),
    path('M6 11.5L11 11.5'),
    path('M6 6.5L8 6.5'),
    path('M6 15.5L8 15.5'),
    path('M13 17C17 17 15 8 19 8L19.5 8'),
    rect(18, 6, 3.5, 4, R(1, p, 1.75)),
  ],
  'rib-lungs-model': () => [
    path('M10 4C7 4 4 9 4 14C4 17 7 16.5 10 15Z'),
    path('M14 4C17 4 20 9 20 14C20 17 17 16.5 14 15Z'),
    path('M12 2.5L12 18.5'),
    path('M7 21.5L17 21.5'),
    path('M12 18.5L12 21.5'),
    path('M4.65 10L10 10M14 10L19.35 10'),
  ],
  'oxygen-mask': (p) => [
    path('M12 3.5C8.5 3.5 6 9 6 12.5C6 16 9 17 12 17S18 16 18 12.5C18 9 15.5 3.5 12 3.5Z'),
    round(12, 12, 2, p),
    path('M2.5 4.5L7.36 7.28'),
    path('M21.5 4.5L16.64 7.28'),
    path('M12 17C12 21 16.5 21 19.5 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'inhaler-spacer': P(5, ['press'], press(3, [19.75, 6.61], 1)),
  'diaphragm-muscle': P(4, ['press'], press(0, [12, 20.5], 1)),
  'chest-x-ray-film': P(5, ['pulse'], pop([2, 3, 4], [12, 12.74], 0.08)),
  'suction-pump': P(7, ['rattle'], rattle([2, 3, 4], [17.5, 21.5], 0.8)),
  'ambu-bag': P(5, ['press'], press([0, 4], [12.5, 10], 0.8)),
  'incentive-spirometer': P(7, ['lift'], lift(2, [8.5, 11.5], 3)),
  'rib-lungs-model': P(6, ['pulse'], pop([0, 1], [12, 10.1], 0.08)),
  'oxygen-mask': P(5, ['pulse'], pop([0, 1], [12, 10.25], 0.08)),
}
