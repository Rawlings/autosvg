// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cone-collar': 'medical',
  'recovery-suit': 'medical',
  'pet-stethoscope': 'medical',
  'vet-exam-table': 'medical',
  'pet-scale': 'medical',
  'animal-x-ray': 'medical',
  'paw-bandage': 'medical',
  'flea-comb': 'medical',
  'flea-collar': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'cone-collar': () => [
    path('M2.5 9.5L7.5 21h9l5-11.5'),
    path('M2.5 9.5c5 3 14 3 19 0'),
    path('M8 11.5V7c0-4.5 8-4.5 8 0v4.5'),
    path('M8.84 4.83C6 2.5 3.5 4.5 5 8.5L8 7.5'),
    path('M15.16 4.83C18 2.5 20.5 4.5 19 8.5L16 7.5'),
    dot(10.5, 7),
    dot(13.5, 7),
    dot(12, 9.5),
  ],
  'recovery-suit': () => [
    path('M9 3h6l1 3 4.5 1v4l-3.5.5v4.5l3.5.5v4l-4.5 1-1.5-2.5h-5L8 21.5l-4.5-1v-4l3.5-.5v-4.5L3.5 11V7L8 6z'),
    path('M12 6.5L12 15.5'),
  ],
  'pet-stethoscope': (p) => [
    path('M3.5 3v5c0 6 9 6 9 0V3'),
    path('M8 12.5V16c0 6.3 9.5 6.3 9.5 0v-1'),
    round(17.5, 12.5, 2.5, p),
    path('M18 5.5c1.2 0 2.3 1.5 2 2.3s-1.2.4-2 .4s-1.7.4-2-.4s.8-2.3 2-2.3z'),
    dot(15.5, 4),
    dot(18, 3),
    dot(20.5, 4),
  ],
  'vet-exam-table': () => [
    path('M3 14L21 14'),
    path('M12 14L12 20.5'),
    path('M7 20.5L17 20.5'),
    path('M7.5 14V3.5L10.5 6h3l3-2.5V14'),
    dot(10.5, 9.5),
    dot(13.5, 9.5),
  ],
  'pet-scale': (p) => [
    rect(3, 15.5, 18, 5.5, R(2, p, 2.75)),
    path('M10 18.25L14 18.25'),
    path('M12 7.5c1.8 0 3.8 2.5 3.3 4s-2 .8-3.3.8s-2.8.7-3.3-.8s1.5-4 3.3-4z'),
    round(7, 7.5, 1.5, p),
    round(17, 7.5, 1.5, p),
    round(10, 4, 1.5, p),
    round(14, 4, 1.5, p),
  ],
  'animal-x-ray': (p) => [
    rect(2.5, 4, 19, 16, R(2.5, p, 8)),
    path('M8.5 12L17 12'),
    path('M8.5 12L7 9.5H5.5v5H7z'),
    path('M11 8.5L11 15.5'),
    path('M14 9L14 15'),
    path('M19 9l-2 3l2 3'),
  ],
  'paw-bandage': () => [
    path(
      'M7.5 3L7.5 13.5C5.5 14.5 4.5 16 4.5 18C4.5 20 6 21 7.5 21L17 21C18.5 21 19.5 20 19.5 18.5S18 15.5 15 15L15 3',
    ),
    path('M7.5 7L15 9'),
    path('M7.5 11L15 13'),
    path('M16 21L16 18.5'),
  ],
  'flea-comb': (p) => [
    rect(3, 4, 12.5, 5.5, R(2, p, 2.75)),
    path('M15.5 6.75L21 6.75'),
    path('M5 9.5L5 18'),
    path('M8 9.5L8 18'),
    path('M11 9.5L11 18'),
    path('M14 9.5L14 18'),
    round(18.5, 17, 2, p),
    path('M17.09 15.59L15.5 14M19.91 15.59L21.5 14M17.09 18.41L15.5 20M19.91 18.41L21.5 20'),
  ],
  'flea-collar': (p) => [
    path('M3 15.5c0-2.8 4-5 9-5s9 2.2 9 5s-4 5-9 5s-9-2.2-9-5z'),
    path('M6.5 15.5c0-1.2 2.5-2.2 5.5-2.2s5.5 1 5.5 2.2s-2.5 2.2-5.5 2.2s-5.5-1-5.5-2.2z'),
    round(12, 5, 2, p),
    path('M10.59 3.59L9 2.5M13.41 3.59L15 2.5M10.59 6.41L9 7.5M13.41 6.41L15 7.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cone-collar': P(8, ['shake'], swing(ALL, [12, 21], 8)),
  'recovery-suit': P(2, ['wiggle'], swing(ALL, [12, 3], 6)),
  'pet-stethoscope': P(7, ['listen'], pop(2, [17.5, 12.5], 0.15)),
  'vet-exam-table': P(6, ['examine'], lift([0, 3, 4, 5], [12, 8.75], 1)),
  'pet-scale': P(7, ['weigh'], press(ALL, [12, 21], 1)),
  'animal-x-ray': P(6, ['scan'], ...stagger([3, 4], { x: 0.8, y: 0 })),
  'paw-bandage': P(4, ['heal'], swing(ALL, [12, 3], 6)),
  'flea-comb': P(8, ['comb'], rattle([0, 1, 2, 3, 4, 5], [12, 11], 1)),
  'flea-collar': P(4, ['shake'], swing(ALL, [12, 20.5], 6)),
}
