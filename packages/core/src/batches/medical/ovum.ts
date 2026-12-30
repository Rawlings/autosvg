// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  ovum: 'medical',
  'sperm-cell': 'medical',
  placenta: 'medical',
  'intrauterine-device': 'medical',
  'menstrual-cup': 'medical',
  tampon: 'medical',
  'sanitary-pad': 'medical',
  'contraceptive-patch': 'medical',
  'birth-control-pack': 'medical',
  condom: 'medical',
}

export const recipes: Record<string, Recipe> = {
  ovum: (p) => [round(12, 12, 9.5, p), round(12, 12, 6, p), round(10.5, 10.5, 2, p)],
  'sperm-cell': () => [
    path('M16 2.5C19 2.5 21.5 5 21.5 8S18.5 13 15.5 12.5S11.5 9.5 12 7S14 2.5 16 2.5Z'),
    path('M12.9 11.15C10.5 13.5 12 15.5 9.5 17.5S5 17 2.5 21.5'),
  ],
  placenta: () => [
    path('M2.5 9.5C2.5 5.5 6.5 2.5 12 2.5S21.5 5.5 21.5 9.5S17.5 17 12 17S2.5 13.5 2.5 9.5Z'),
    path('M12 11V6M12 11 7 8M12 11l5-3'),
    path('M12 11C12 15 17 15 16 18S12 19.5 12 21.5'),
  ],
  'intrauterine-device': () => [
    path('M4.5 3C6 6 8.5 6.5 12 6.5S18 6 19.5 3'),
    path('M12 6.5L12 16.5'),
    path('M9.5 9.5L14.5 9.5M9.5 12L14.5 12M9.5 14.5L14.5 14.5'),
    path('M12 16.5C12 19 9.5 19 9.5 21.5'),
    path('M12 16.5C12 19 14.5 19 14.5 21.5'),
  ],
  'menstrual-cup': (p) => [
    rect(4.5, 3, 15, 3, R(1.5, p, 1.5)),
    path('M5.5 6C5.5 13.5 8 16.5 12 16.5S18.5 13.5 18.5 6'),
    path('M12 16.5L12 21.5'),
    path('M10 19.5L14 19.5'),
  ],
  tampon: () => [
    path('M8 15L8 6.5C8 4 9.5 2.5 12 2.5S16 4 16 6.5L16 15Z'),
    path('M8 11.5L16 11.5'),
    path('M12 15C12 18.5 16.5 17 15.5 19.5S12.5 20.5 11 21.5'),
  ],
  'sanitary-pad': (p) => [
    path(
      'M12 2.5C15 2.5 16.5 4.5 16.5 7.5L16.5 9C20 8.5 21 10 21 12S20 15.5 16.5 15L16.5 16.5C16.5 19.5 15 21.5 12 21.5S7.5 19.5 7.5 16.5L7.5 15C4 15.5 3 14 3 12S4 8.5 7.5 9L7.5 7.5C7.5 4.5 9 2.5 12 2.5Z',
    ),
    rect(10, 6, 4, 12, R(2, p, 2)),
  ],
  'contraceptive-patch': (p) => [
    path(
      'M3.5 6.5C3.5 4.5 4.5 3.5 6.5 3.5L17.5 3.5C19.5 3.5 20.5 4.5 20.5 6.5L20.5 14.5L14.5 20.5L6.5 20.5C4.5 20.5 3.5 19.5 3.5 17.5Z',
    ),
    path('M20.5 14.5L17 14.5C15 14.5 14.5 15 14.5 17L14.5 20.5'),
    round(11, 11, 3.5, p),
  ],
  'birth-control-pack': (p) => [
    rect(3, 3, 18, 18, R(3, p, 9)),
    path(
      'M7.5 7.5L7.51 7.5M12 7.5L12.01 7.5M16.5 7.5L16.51 7.5M7.5 12L7.51 12M12 12L12.01 12M16.5 12L16.51 12M7.5 16.5L7.51 16.5M12 16.5L12.01 16.5M16.5 16.5L16.51 16.5',
    ),
  ],
  condom: (p) => [
    path('M7 18L7 9C7 5.5 8.5 4.5 10.5 4C10.5 1.5 13.5 1.5 13.5 4C15.5 4.5 17 5.5 17 9L17 18'),
    rect(5, 18, 14, 3.5, R(1.75, p, 1.75)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  ovum: P(3, ['float'], pop([1, 2], [12, 12], 0.1)),
  'sperm-cell': P(2, ['swim'], swing(1, [12.9, 11.15], 10)),
  placenta: P(3, ['sway'], swing(2, [12, 11], 8)),
  'intrauterine-device': P(5, ['sway'], swing([3, 4], [12, 16.5], 8)),
  'menstrual-cup': P(4, ['fill'], press(ALL, [12, 21.5], 0.8)),
  tampon: P(3, ['sway'], swing(2, [13.32, 15], 10)),
  'sanitary-pad': P(2, ['settle'], press(ALL, [12, 12], 0.6)),
  'contraceptive-patch': P(3, ['peel'], pop(1, [20.5, 20.5], 0.2)),
  'birth-control-pack': P(2, ['press'], pop(1, [12.01, 12], 0.08)),
  condom: P(2, ['stretch'], press(0, [12, 18], 1)),
}
