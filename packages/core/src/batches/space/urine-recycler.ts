// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'urine-recycler': 'space',
  'oxygen-generator': 'space',
  'space-seedling': 'space',
  'tool-tether-reel': 'space',
  'pistol-grip-space-tool': 'space',
  'lander-ramp': 'space',
  'rover-wheel': 'space',
  'sample-return-capsule': 'space',
  'drill-arm-rover': 'space',
  'seismic-probe': 'space',
}

export const recipes: Record<string, Recipe> = {
  'urine-recycler': (p) => [
    path('M9 3C11 5.5 12.5 7.5 12.5 9A3.5 3.5 0 0 1 5.5 9C5.5 7.5 7 5.5 9 3Z'),
    path('M16 5C19.5 6.5 21 9 21 12'),
    path('M18.5 10.5L21 12.5L21.5 9'),
    path('M8 19C4.5 17.5 3 15 3 12'),
    path('M5.5 13.5L3 11.5L2.5 15'),
    rect(11, 15, 8, 6.5, R(1.5, p, 3.25)),
  ],
  'oxygen-generator': (p) => [
    rect(3, 7, 13, 14, R(2.5, p, 6.5)),
    round(9.5, 14, 3, p),
    pline(
      [
        [6.5, 7],
        [6.5, 4],
        [12.5, 4],
        [12.5, 7],
      ],
      [0, 1, 1, 0],
      p,
    ),
    round(19.5, 6, 2, p),
    round(20, 12, 1.5, p),
  ],
  'space-seedling': (p) => [
    path('M12 15L12 9'),
    path('M12 12.5C8 12.5 6 10.5 6 7C10 7 12 9 12 12.5Z'),
    path('M12 9.5C12 6 14 3.5 18 3.5C18 7 16 9.5 12 9.5Z'),
    path('M4.5 15L19.5 15C19 19 16 21.5 12 21.5S5 19 4.5 15Z'),
    round(19, 11.5, 1, p),
  ],
  'tool-tether-reel': (p) => [
    round(9, 9, 6.5, p),
    round(9, 9, 2, p),
    path('M15.5 9C18 9 19 11 19 14L19 15'),
    path('M19 15C16.5 15 15.5 16.2 15.5 18A2.75 2.75 0 0 0 21 18'),
    path('M4.4 13.6L2.5 21'),
  ],
  'pistol-grip-space-tool': (p) => [
    rect(3, 4, 13, 7.5, R(2.5, p, 3.75)),
    rect(16, 5.5, 2.5, 4.5, R(0.5, p, 1.25)),
    path('M18.5 7.75L21.5 7.75'),
    poly(
      [
        [6, 11.5],
        [12, 11.5],
        [11, 20],
        [6, 20],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    pline(
      [
        [11.65, 14.5],
        [14, 14.5],
        [14, 11.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'lander-ramp': (p) => [
    poly(
      [
        [5, 5.5],
        [11, 5.5],
        [13, 9],
        [11, 13],
        [5, 13],
        [3, 9],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M12.5 10L21 20.5'),
    path('M10.91 12.85L17 20.5'),
    path('M5.09 12.85L3 20.5'),
    path('M8 5.5L8 3'),
    path('M3 20.5L21 20.5'),
  ],
  'rover-wheel': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 6.5, p),
    round(12, 12, 2, p),
    path('M12 10C12 8.2 13 7 14 5.8M13.73 13C15.29 13.9 16.86 14.13 18.09 14.26M10.27 13C8.71 13.9 8.14 15 7.43 16.62'),
  ],
  'sample-return-capsule': () => [
    path('M3 9.5C3 5.5 7 2.5 12 2.5S21 5.5 21 9.5Z'),
    path('M4 9.5L10.19 15.91'),
    path('M20 9.5L13.81 15.91'),
    path('M8 19C8 17 10 15.5 12 15.5S16 17 16 19Z'),
    path('M8 19C9.5 22.5 14.5 22.5 16 19'),
  ],
  'drill-arm-rover': (p) => [
    round(6, 19, 2.5, p),
    round(14, 19, 2.5, p),
    rect(3, 11, 14, 5.5, R(1.5, p, 2.75)),
    path('M6 11L6 6'),
    rect(4, 3.5, 4, 2.5, R(0.5, p, 1.25)),
    pline(
      [
        [17, 13],
        [21, 9],
        [21, 17],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'seismic-probe': (p) => [
    path('M7 15A5 4.5 0 0 1 17 15Z'),
    path('M2.5 15.5L21.5 15.5'),
    pline(
      [
        [2.5, 6.5],
        [6, 6.5],
        [8, 3],
        [11, 9.5],
        [13.5, 4.5],
        [15.5, 7],
        [17, 6.5],
        [21.5, 6.5],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M12 15.5L12 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'urine-recycler': P(6, ['swing'], swing([1, 2, 3, 4], [12, 12], 15)),
  'oxygen-generator': P(5, ['lift'], lift([3, 4], [19.5, 8.75], 1.2)),
  'space-seedling': P(5, ['swing'], swing([0, 1, 2], [12, 15], 6)),
  'tool-tether-reel': P(5, ['swing'], swing([2, 3], [15.5, 9], 6)),
  'pistol-grip-space-tool': P(5, ['rattle'], rattle(ALL, [12.25, 12], 0.9)),
  'lander-ramp': P(6, ['press'], press([0, 4], [8, 13], 0.8)),
  'rover-wheel': P(4, ['swing'], swing(ALL, [12, 12], 30)),
  'sample-return-capsule': P(5, ['swing'], swing(ALL, [12, 2.5], 5)),
  'drill-arm-rover': P(6, ['press'], press(5, [19, 13.71], 1)),
  'seismic-probe': P(4, ['rattle'], rattle(2, [12, 6.22], 1)),
}
