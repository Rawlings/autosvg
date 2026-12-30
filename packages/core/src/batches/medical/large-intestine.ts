// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'large-intestine': 'medical',
  'small-intestine': 'medical',
  esophagus: 'medical',
  gallbladder: 'medical',
  pancreas: 'medical',
  'appendix-organ': 'medical',
  endoscope: 'medical',
  'capsule-endoscope': 'medical',
  'feeding-tube': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'large-intestine': () => [
    path(
      'M3.5 17C3.5 15 4 14 3.5 12C3.5 10 4 9 4 8C3.5 5 5 3.5 8 4C9.5 3 11 3 12 4C13.5 3 15 3 16 4C19 3.5 20.5 5 20 8C21 9.5 21 10.5 20.5 12C21 14 20 17 17 17C15.5 17 14.5 18 14.5 20.5L11 20.5C11 16.5 13 14 15.5 14C16.5 13.5 16.5 9 15.5 8.5C13 8 11 8 8.5 8.5C7.5 10 7.5 15.5 8.5 17C8.5 19.5 3.5 20 3.5 17Z',
    ),
    path('M5.54 19.05C5 21 6 21.5 7 21'),
  ],
  'small-intestine': () => [
    path(
      'M9 3C9 5 7.5 5.5 6 5.5C3.5 5.5 3.5 9.5 6 9.5L17 9.5C20 9.5 20 13.5 17 13.5L7 13.5C4 13.5 4 17.5 7 17.5L16 17.5C19 17.5 19 21 16 21L13 21',
    ),
  ],
  esophagus: () => [
    path('M8 2.5L8 10C8 12.5 6 13 5 15C3.5 18.5 6.5 21 11 21C16.5 21 20 17 20 13C20 8.5 14 7.5 11.5 10.5L11.5 2.5'),
    path('M4.75 17.72C9 19 14 17 15 13'),
  ],
  gallbladder: () => [
    path('M12.5 9.5C15.5 10.5 16.5 13.5 15.5 16.5C14.5 20 11 22 8 21C5 20 5 16.5 7 14.5C9 12.5 10 9.5 12.5 9.5Z'),
    path('M12.5 9.5C13 7 14.5 6.5 16 6.5C17.5 6.5 18.5 5 18.5 3'),
    path('M16 6.5C14.5 6 13.5 5 13.5 3'),
  ],
  pancreas: () => [
    path(
      'M3.5 13C3.5 9.5 7 8.5 10 9.5C13 10 15 6.5 18.5 6.5C21.5 6.5 21.5 10 19 11C15.5 12.5 14 15.5 10 15.5C9 15.5 9 18.5 6.5 18.5C4 18.5 3.5 16 3.5 13Z',
    ),
    path('M6.5 13.5C11 13.5 14 9.5 18 9'),
    path('M9.5 13L9 11.5'),
    path('M13.2 10.99L15.28 13.38'),
  ],
  'appendix-organ': () => [
    path('M5 3L5 14C5 17.5 7.5 19 10 19C13 19 15 17 15 14C17 14 19 13 19 11.5C19 10 17 9.5 15 9.5L15 3'),
    path('M10 19C10 22 14 22.5 15.5 20C16.5 18 19 18.5 19 20.5'),
  ],
  endoscope: (p) => [
    rect(4.5, 3, 6, 9, R(2.5, p, 3)),
    round(13, 7.5, 2.5, p),
    path('M7.5 12L7.5 15C7.5 22.5 19 22.5 19 15L19 11'),
    rect(17.5, 4, 3, 7, R(1.5, p, 1.5)),
  ],
  'capsule-endoscope': (p) => [
    rect(3, 8, 14, 8, R(4, p, 4)),
    path('M9 8L9 16'),
    round(13, 12, 1.5, p),
    path('M19.5 9C20.5 10.5 20.5 13.5 19.5 15'),
  ],
  'feeding-tube': (p) => [
    path('M9 7L9 9C9 11 6 11 5 13.5C3.5 17.5 6.5 21 11 21C16.5 21 20 17.5 20 13.5C20 9 14.5 8 12 10.5L12 7'),
    round(14, 15, 2, p),
    path('M14 15C14 11 16 5 16 3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'large-intestine': P(2, ['press'], pop(ALL, [12.16, 12.22], 0.08)),
  'small-intestine': P(1, ['flow'], rattle(ALL, [11.69, 12], 0.8)),
  esophagus: P(2, ['press'], pop(0, [12.3, 11.75], 0.08)),
  gallbladder: P(3, ['press'], pop(ALL, [12.05, 12.13], 0.1)),
  pancreas: P(4, ['press'], pop(ALL, [12.16, 12.5], 0.1)),
  'appendix-organ': P(2, ['swing'], swing(1, [10, 19], 8)),
  endoscope: P(4, ['swing'], swing([2, 3], [7.5, 12], 5)),
  'capsule-endoscope': P(4, ['pulse'], pop(3, [19.5, 12], 0.15)),
  'feeding-tube': P(3, ['swing'], swing(2, [14, 15], 6)),
}
