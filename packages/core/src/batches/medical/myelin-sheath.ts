// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'myelin-sheath': 'medical',
  'pituitary-gland': 'medical',
  'cranial-nerves': 'medical',
  'brain-wave': 'medical',
  'neuron-network-cluster': 'medical',
  'halo-brace': 'medical',
  'seizure-alert-band': 'medical',
  'hydrocephalus-shunt': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'myelin-sheath': (p) => [
    path('M2.5 12L4 12'),
    rect(4, 8.5, 3.5, 7, R(1.75, p, 1.75)),
    path('M7.5 12L10.5 12'),
    rect(10.5, 8.5, 3.5, 7, R(1.75, p, 1.75)),
    path('M14 12L16.5 12'),
    rect(16.5, 8.5, 3.5, 7, R(1.75, p, 1.75)),
    path('M20 12L21.5 12'),
  ],
  'pituitary-gland': (p) => [
    path('M4 3.5C6 5.5 9 6.5 10.5 7C11 7.2 11.3 8 11.3 9L11.3 11.51'),
    round(11.5, 15, 3.5, p),
    path('M20 3.5C18 5.5 15 6.5 13.5 7C13 7.2 12.7 8 12.7 9'),
    path('M4 16C5 20 8 20.5 11.5 20.5S18 20 19 16'),
  ],
  'cranial-nerves': () => [
    path(
      'M12 3.5C16 3.5 18 5.5 18 8C18 10 16.5 11 15 12C14 12.8 14 14 14 15.5L14 21.5L10 21.5L10 15.5C10 14 10 12.8 9 12C7.5 11 6 10 6 8C6 5.5 8 3.5 12 3.5Z',
    ),
    path('M6.11 7.02L2.5 6'),
    path('M7.27 10.71L3 12.5'),
    path('M10 15L5.5 18.5'),
    path('M17.89 7.02L21.5 6'),
    path('M16.73 10.71L21 12.5'),
    path('M14 15L18.5 18.5'),
  ],
  'brain-wave': () => [
    path(
      'M2.5 12L4.5 12C5.5 12 5.5 8 6.5 8S8 17 9 17S10.5 4 12 4S13.5 20 15 20S16.5 9 17.5 9S18.5 13.5 19.5 13.5S20 12 21.5 12',
    ),
  ],
  'neuron-network-cluster': (p) => [
    round(12, 12, 3, p),
    round(5, 5, 2, p),
    round(19, 5, 2, p),
    round(5, 19, 2, p),
    round(19, 19, 2, p),
    path('M6.4 6.4L9.9 9.9M17.6 6.4L14.1 9.9M6.4 17.6L9.9 14.1M17.6 17.6L14.1 14.1'),
  ],
  'halo-brace': (p) => [
    path('M5 6.5C5 4.5 8 3.5 12 3.5S19 4.5 19 6.5S16 9.5 12 9.5S5 8.5 5 6.5Z'),
    round(12, 12, 3.5, p),
    path('M5 6.5L6.39 16.2'),
    path('M19 6.5L17.61 16.2'),
    path('M3.5 21C3.5 18 5.5 16 7.5 16L16.5 16C18.5 16 20.5 18 20.5 21'),
  ],
  'seizure-alert-band': (p) => [
    rect(7, 7, 10, 10, R(3, p, 5)),
    path('M8.5 7.32L8.5 4.5C8.5 3.5 9 2.5 10 2.5L14 2.5C15 2.5 15.5 3.5 15.5 4.5L15.5 7.32'),
    path('M8.5 16.68L8.5 19.5C8.5 20.5 9 21.5 10 21.5L14 21.5C15 21.5 15.5 20.5 15.5 19.5L15.5 16.68'),
    pline(
      [
        [13, 9.5],
        [10.5, 12.5],
        [13.5, 12.5],
        [11, 15],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M19.5 9C20.5 11 20.5 13 19.5 15'),
    path('M4.5 9C3.5 11 3.5 13 4.5 15'),
  ],
  'hydrocephalus-shunt': (p) => [
    path('M12 2.5C7 2.5 3.5 5.5 3.5 10C3.5 14 6 14.5 6 16.5L6 19'),
    path('M12 2.5C16.5 2.5 19.5 5.5 19.5 9.5C19.5 13 17 14 17 17L17 19'),
    round(14, 9, 2, p),
    path('M12 9L10 9C9 9 8.5 9.5 8.5 10.5C8.5 13.5 12 14.5 12 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'myelin-sheath': P(7, ['flow'], pop(1, [5.75, 12], 0.2)),
  'pituitary-gland': P(4, ['beat'], pop(1, [11.5, 15], 0.2)),
  'cranial-nerves': P(7, ['beat'], pop(ALL, [12, 12.5], 0.08)),
  'brain-wave': P(1, ['beat'], pop(ALL, [12, 12], 0.08)),
  'neuron-network-cluster': P(6, ['beat'], pop(0, [12, 12], 0.15), pop([1, 2, 3, 4], [12, 12], 0.1)),
  'halo-brace': P(5, ['nod'], swing(1, [12, 15.5], 8)),
  'seizure-alert-band': P(6, ['buzz'], rattle([0, 3], [12, 12], 0.8), pop([4, 5], [12, 12], 0.15)),
  'hydrocephalus-shunt': P(4, ['flow'], pop(2, [14, 9], 0.2)),
}
