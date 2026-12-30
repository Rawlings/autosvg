// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, pulse, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pinwheel-sensory-tester': 'medical',
  'brain-electrode': 'medical',
  'deep-brain-stimulator': 'medical',
  'lumbar-puncture-needle': 'medical',
  brainstem: 'medical',
  cerebellum: 'medical',
  'skull-cross-section': 'medical',
  'head-bandage': 'medical',
  'neck-brace': 'medical',
  'nerve-stimulator': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'pinwheel-sensory-tester': (p) => [
    round(14.5, 9.5, 3.5, p),
    path(
      'M14.5 6L14.5 2.5M18 9.5L21.5 9.5M17 7L19.5 4.5M17 12L19.5 14.5M12 7L9.5 4.5M11 9.5L7.5 9.5M14.5 13L14.5 16.5',
    ),
    path('M12 12L3.5 20.5'),
  ],
  'brain-electrode': () => [
    path(
      'M9.5 20C8 21 5 20.5 4.5 18C2 17 2 13.5 4.5 12.5C4.5 9.5 7 8 9 8.5C10.5 6.5 13.5 6.5 15 8C17.5 7.5 20 9.5 19.8 12C21.8 13.5 21.3 17 18.8 17.5C18.3 20 15.8 21 13.8 20C12.8 21 10.8 21 9.5 20Z',
    ),
    path('M17.5 3L11.15 13.65'),
    dot(11.5, 14),
  ],
  'deep-brain-stimulator': (p) => [
    path(
      'M8 21L8 17.5L6.5 17.5C5.5 17.5 5 17 5 16L5 13L3 12C3.7 11 5 10.2 5 8.5C5 5 8 2.5 12.5 2.5C17 2.5 20 5.5 20 9.5C20 12.5 19 14 17.5 15.5L17.5 16',
    ),
    path('M11 7.5C14 8.5 14.5 11.5 14 14C13.5 16 13 16.5 13 17.5'),
    rect(10.5, 17.5, 6.5, 4, R(1, p, 2)),
  ],
  'lumbar-puncture-needle': (p) => [
    rect(3, 3, 8, 6.5, R(2.5, p, 3.25)),
    rect(3, 14.5, 8, 6.5, R(2.5, p, 3.25)),
    path('M8 12L16.5 12'),
    rect(16.5, 9.5, 3, 5, R(1, p, 1.5)),
    path('M19.5 12L21.5 12'),
  ],
  brainstem: (p) => [
    path(
      'M6.5 11.5C4 11.5 2.5 10 2.5 8S4.5 5 6 5C7 3 10 2 12 3C14 2 17 2.5 18.5 4.5C20.5 4.7 21.5 6.3 21.5 8C21.5 10 19.5 11.5 16.5 11.5Z',
    ),
    path('M8.5 11.5C8.5 13 6.5 13.5 6.5 15.5S9 17.5 9 19.5L9 21.5L13.5 21.5L13.5 11.5'),
    round(16.5, 15, 3, p),
  ],
  cerebellum: () => [
    path('M12 6.5C14.5 4 21.5 5 21.5 12C21.5 18.5 15 20 12 17C9 20 2.5 18.5 2.5 12C2.5 5 9.5 4 12 6.5Z'),
    path('M12 6.5L12 17'),
    path('M2.63 10.44C6 12 9 12 12 11C15 12 18 12 21.37 10.44'),
    path('M3.48 15.82C6.5 16 9.5 15.5 12 14C14.5 15.5 17.5 16 20.52 15.82'),
  ],
  'skull-cross-section': () => [
    path('M7 21.5L7 18.5C4.5 17 2.5 15 2.5 11.5C2.5 6 6.5 2.5 12 2.5S21.5 6 21.5 11.5C21.5 15 19.5 17 17 18.5L17 21.5'),
    path('M12 5.5C16 5.5 18.5 8 18.5 11.5S16 18 12 18S5.5 15 5.5 11.5S8 5.5 12 5.5Z'),
    path('M12 5.5L12 9.5C12 11.5 9 11 9 13M12 9.5C12 11.5 15 11 15 13'),
  ],
  'head-bandage': (p) => [
    round(11.5, 12, 8.5, p),
    path('M3.5 9C8.5 7.5 14.5 7.5 19.5 9'),
    path('M3 12.5C9 11.5 15 8.5 17.27 5.75'),
    dot(8.5, 14.5),
    dot(14.5, 14.5),
    path('M19.5 9L21.5 7.5'),
  ],
  'neck-brace': (p) => [
    round(12, 7.5, 5, p),
    path('M6.5 13C10 15 14 15 17.5 13L17.5 19C14 21 10 21 6.5 19Z'),
    path('M10 16.8L14 16.8'),
    path('M6.5 18C4 18.5 3 19.5 2.5 21.5'),
    path('M17.5 18C20 18.5 21 19.5 21.5 21.5'),
  ],
  'nerve-stimulator': (p) => [
    rect(3, 9, 10, 12.5, R(2, p, 5)),
    round(8, 13.5, 2, p),
    path('M6 18.5L10 18.5'),
    path('M8 9L8 6.5C8 1.5 19 1.5 19 6.5L19 8'),
    rect(17, 8, 4, 9, R(1.5, p, 2)),
    path('M19 17L19 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pinwheel-sensory-tester': P(
    3,
    ['whir'],
    swing(1, [14.5, 9.5], 25),
    on(0, [14.5, 9.5], pulse(1, { t: 0.2, w: 0.8, s: 0.1 })),
  ),
  'brain-electrode': P(3, ['poke'], lift([1, 2], [14.25, 8.75], 1)),
  'deep-brain-stimulator': P(3, ['beat'], pop(2, [13.75, 19.5], 0.15)),
  'lumbar-puncture-needle': P(5, ['poke'], lift([2, 3, 4], [14.75, 12], 1)),
  brainstem: P(3, ['beat'], pop(0, [12, 2.5], 0.1), pop(2, [16.5, 15], 0.12)),
  cerebellum: P(4, ['beat'], pop(ALL, [12, 11.87], 0.1)),
  'skull-cross-section': P(3, ['beat'], pop(2, [12, 9.25], 0.15)),
  'head-bandage': P(6, ['nod'], swing(ALL, [11.5, 20.5], 6)),
  'neck-brace': P(5, ['nod'], swing(0, [12, 13], 8)),
  'nerve-stimulator': P(6, ['buzz'], rattle([4, 5], [19, 14.75], 0.8)),
}
