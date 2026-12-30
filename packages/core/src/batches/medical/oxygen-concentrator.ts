// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'oxygen-concentrator': 'medical',
  'nasal-cannula': 'medical',
  'cpap-machine': 'medical',
  'cpap-mask': 'medical',
  ventilator: 'medical',
  'tracheostomy-tube': 'medical',
  'endotracheal-tube': 'medical',
  laryngoscope: 'medical',
  'chest-drain': 'medical',
  bronchoscope: 'medical',
}

export const recipes: Record<string, Recipe> = {
  'oxygen-concentrator': (p) => [
    rect(4.5, 5, 15, 14.5, R(2.5, p, 7.25)),
    pline(
      [
        [9, 2.5],
        [15, 2.5],
        [15, 5],
        [9, 5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    round(10, 10.5, 2.5, p),
    path('M14.5 11.5C14.8 10.3 17 10.5 16.8 11.7L14.5 14L17 14'),
    path('M8 16.5L11 16.5'),
    path('M7 19.5L7 21.5'),
    path('M17 19.5L17 21.5'),
  ],
  'nasal-cannula': () => [
    path('M10 2.5C10 6 7.5 7 7.5 9.5S10 12 12 11C14 12 16.5 11.5 16.5 9.5S14 6 14 2.5'),
    path('M10.5 15L10.5 13M13.5 15L13.5 13'),
    path('M10.5 15L13.5 15C17.5 15 21 12.5 21 7M10.5 15C6.5 15 3 12.5 3 7'),
    path('M12 15L12 21.5'),
  ],
  'cpap-machine': (p) => [
    rect(2.5, 13, 19, 8.5, R(2.5, p, 4.25)),
    rect(5.5, 15.5, 8, 3.5, R(1, p, 1.75)),
    round(17.5, 17, 1.5, p),
    path('M7 13C7 7 12 10.5 14 8S15 4.5 17.5 4.5'),
    round(19.5, 4.5, 2, p),
  ],
  'cpap-mask': () => [
    path('M12 3.5C9 3.5 8 8 6 11.5C4 15.5 8 16 12 16S20 15.5 18 11.5C16 8 15 3.5 12 3.5Z'),
    path('M12 8C10.5 8 9 11 9 12S10.5 13 12 13S15 13 15 12S13.5 8 12 8Z'),
    path('M7 9.5L2.5 7M17 9.5L21.5 7'),
    path('M12 16L12 18C12 20 13.5 21.5 15.5 21.5L21.5 21.5'),
  ],
  ventilator: (p) => [
    rect(3, 2.5, 13, 9.5, R(2, p, 4.75)),
    path('M5 7.5L7.5 7.5L9 5L10.5 10L12 7.5L14 7.5'),
    rect(5, 14.5, 9, 5, R(1, p, 2.5)),
    path('M9.5 12L9.5 14.5'),
    path('M7 19.5L7 21.5M12 19.5L12 21.5'),
    path('M14 17C18.5 17 15.5 8 19 8S21.5 11 21.5 14.5'),
  ],
  'tracheostomy-tube': (p) => [
    rect(8, 3.5, 3, 17, R(1.5, p, 1.5)),
    rect(3.5, 9, 4.5, 6, R(1, p, 2.25)),
    path('M11 8.5C17 8.5 21.5 12.5 21.5 20.5L16.5 20.5C16.5 16.5 14.5 14.5 11 14.5'),
  ],
  'endotracheal-tube': (p) => [
    rect(3.5, 2.5, 6, 2.5, R(0.5, p, 1.25)),
    path('M5 5C5 12 8 16 12 18M8 5C8 10.5 10 13.5 13.43 14.82'),
    path('M12 18C11.5 15 14 14 16 15S19 18.5 17 20S12.5 20 12 18Z'),
    path('M17.37 16.1L21 18L19.5 20.5L17 20'),
    path('M9.59 11.76C14 11.5 14 6.5 17 6.5'),
    round(19, 6.5, 2, p),
  ],
  laryngoscope: (p) => [
    rect(3.5, 8.5, 5, 13, R(2, p, 2.5)),
    path('M4.5 8.71L4.5 2.5L8.5 2.5C14.5 2.5 19.5 6 21 12.5C17.5 8.5 13.5 7 7.5 7L7.5 8.71'),
    path('M3.5 13L8.5 13'),
    path('M3.5 16.5L8.5 16.5'),
  ],
  'chest-drain': (p) => [
    rect(7, 9.5, 13, 12, R(2.5, p, 6)),
    rect(9.5, 6.5, 8, 3, R(0.5, p, 1.5)),
    path('M4 2.5C8.5 2.5 11.5 3 11.5 6.5L11.5 18'),
    path('M15.5 6.5L15.5 2.5'),
    path('M7 15.5C9 14 9.5 14 11.5 15.5S14 17 15.5 15.5S18 14 20 15.5'),
  ],
  bronchoscope: (p) => [
    rect(4, 7, 6, 8, R(2, p, 3)),
    path('M7 7L7 4.5'),
    rect(5, 2.5, 4, 2, R(1, p, 1)),
    path('M10 9L12.5 8'),
    path('M7 15C7 23.5 17.5 23 17.5 14.5S21 8 20.5 3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'oxygen-concentrator': P(7, ['boil'], rattle(ALL, [12, 21.5], 0.8)),
  'nasal-cannula': P(4, ['swing'], swing(ALL, [12, 2.5], 5)),
  'cpap-machine': P(5, ['boil'], rattle(ALL, [12, 21.5], 0.8)),
  'cpap-mask': P(4, ['pulse'], pop(1, [12, 10.5], 0.1)),
  ventilator: P(6, ['pulse'], pop(1, [9.5, 7.5], 0.15)),
  'tracheostomy-tube': P(3, ['rattle'], rattle(ALL, [12.5, 12], 0.8)),
  'endotracheal-tube': P(6, ['pulse'], pop(5, [19, 6.5], 0.15)),
  laryngoscope: P(4, ['swing'], swing(ALL, [12.25, 21.5], 8)),
  'chest-drain': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  bronchoscope: P(5, ['swing'], swing(4, [7, 15], 6)),
}
