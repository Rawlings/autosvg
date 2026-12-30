// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'brain-hemisphere': 'medical',
  'brain-scan-film': 'medical',
  'eeg-cap': 'medical',
  'neuron-synapse': 'medical',
  'spinal-cord': 'medical',
  'nerve-fiber': 'medical',
  'reflex-arc': 'medical',
  'mri-scanner': 'medical',
  'head-coil': 'medical',
  'tuning-fork-neuro': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'brain-hemisphere': () => [
    path(
      'M10 16.5C8.5 17.5 5 17.5 4.5 14.5C2 13.5 2 10 4.5 9C4.5 6 7 4.5 9 5C10.5 3 14 3 15.5 4.5C18 4 20.5 6 20.3 8.5C22.3 10 21.8 13.5 19.3 14C18.8 16.5 15.8 17.5 14 16.5C13 17.5 11 17.5 10 16.5Z',
    ),
    path('M14 16.5C14 18.5 14.5 20 16 21'),
    path('M8 10C9.5 8.5 12 9 11.5 11.5S13.5 14.5 15 13.5'),
    path('M14 7.5C13.5 9.3 15 10.5 17 10'),
  ],
  'brain-scan-film': (p) => [
    rect(3.5, 2.5, 17, 19, R(2, p, 8.5)),
    path('M12 6C16 6 17.5 8.5 17.5 12S15.5 18.5 12 18.5S6.5 15.5 6.5 12S8 6 12 6Z'),
    path('M12 6L12 18.5'),
    path('M9.5 10C10.5 10.5 10.5 12.5 9.5 14'),
    path('M14.5 10C13.5 10.5 13.5 12.5 14.5 14'),
  ],
  'eeg-cap': (p) => [
    path('M5 11.5A7 7 0 0 1 19 11.5Z'),
    path('M6.5 11.5L6.5 15C6.5 18.5 9 21.5 12 21.5S17.5 18.5 17.5 15L17.5 11.5'),
    round(12, 4.5, 1.5, p),
    round(7, 6.5, 1.5, p),
    round(17, 6.5, 1.5, p),
    dot(9.5, 15),
    dot(14.5, 15),
  ],
  'neuron-synapse': () => [
    path('M10 2.5L10 5.5C10 8 4.5 8 4.5 11.5L19.5 11.5C19.5 8 14 8 14 5.5L14 2.5'),
    dot(8.5, 15),
    dot(12, 16),
    dot(15.5, 15),
    path('M4.5 21.5C4.5 18 19.5 18 19.5 21.5'),
  ],
  'spinal-cord': () => [
    path('M10 2.5L10 17C10 18.5 11 20 12 21.5C13 20 14 18.5 14 17L14 2.5'),
    path('M10 6C7 6 4.5 7.5 4 10'),
    path('M14 6C17 6 19.5 7.5 20 10'),
    path('M10 12C7 12 5.5 13.5 5 16.5'),
    path('M14 12C17 12 18.5 13.5 19 16.5'),
  ],
  'nerve-fiber': () => [
    path('M8 5C8.5 7 9.5 8 11.5 8.5C9.5 9 8.5 10 8 12C7.5 10 6.5 9 4.5 8.5C6.5 8 7.5 7 8 5Z'),
    path('M8 5L8 2.5M4.5 8.5L2.5 8.5M8 12L6.5 14.5'),
    path('M11.5 8.5C15.5 9 12.5 16.5 17.5 17.5'),
    path('M21.5 15.5L17.5 17.5L18.5 21.5'),
  ],
  'reflex-arc': (p) => [
    path(
      'M2.5 6L11 6C13.5 6 15 7.5 15 10L15 17L18 18.5C19 19 18.5 20.5 17.5 20.5L13.5 20.5A2 2 0 0 1 11.5 18.5L11.5 12.5L2.5 12.5',
    ),
    poly(
      [
        [17, 2.5],
        [21.5, 5],
        [17, 8],
      ],
      [1, 1, 1],
      p,
    ),
    path('M19.42 6.38L21.5 10'),
    path('M19.5 13C21 14.5 21.5 16 21.3 17.5'),
  ],
  'mri-scanner': (p) => [
    rect(3, 2.5, 18, 18, R(6, p, 9)),
    round(12, 10, 5, p),
    poly(
      [
        [9.5, 13],
        [14.5, 13],
        [16.5, 21.5],
        [7.5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'head-coil': (p) => [
    path('M4.5 17.5L4.5 11A7.5 7.5 0 0 1 19.5 11L19.5 17.5'),
    rect(3, 17.5, 18, 4, R(1.5, p, 2)),
    path('M9 4.2L9 17.5'),
    path('M15 4.2L15 17.5'),
    path('M4.5 11L19.5 11'),
  ],
  'tuning-fork-neuro': (p) => [
    path('M9 7v4c0 4 6 4 6 0V7'),
    path('M12 14L12 21.5'),
    rect(7.5, 2.5, 3, 4.5, R(1, p, 1.5)),
    rect(13.5, 2.5, 3, 4.5, R(1, p, 1.5)),
    path('M4.5 6C3.7 7.5 3.7 9.5 4.5 11'),
    path('M19.5 6C20.3 7.5 20.3 9.5 19.5 11'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'brain-hemisphere': P(4, ['beat'], pop(ALL, [12.08, 12.22], 0.1)),
  'brain-scan-film': P(5, ['beat'], pop([1, 2, 3, 4], [12, 12.25], 0.08)),
  'eeg-cap': P(7, ['beat'], pop([2, 3, 4], [12, 5.5], 0.3)),
  'neuron-synapse': P(5, ['flow'], lift([1, 2, 3], [12, 15.5], 1)),
  'spinal-cord': P(5, ['beat'], pop(ALL, [12, 2.5], 0.08)),
  'nerve-fiber': P(4, ['flow'], pop(0, [8, 8.5], 0.15)),
  'reflex-arc': P(4, ['kick'], swing([1, 2], [21.5, 10], -20)),
  'mri-scanner': P(3, ['beat'], pop(1, [12, 10], 0.08)),
  'head-coil': P(5, ['press'], press([0, 2, 3, 4], [12, 17.5], 1)),
  'tuning-fork-neuro': P(6, ['buzz'], rattle([0, 2, 3], [12, 14], 0.8), pop([4, 5], [12, 8.5], 0.15)),
}
