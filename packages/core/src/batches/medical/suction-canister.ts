// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'suction-canister': 'medical',
  'dialysis-machine': 'medical',
  'dialyzer-filter': 'medical',
  'urinary-catheter': 'medical',
  prostate: 'medical',
  bedpan: 'medical',
  cystoscope: 'medical',
  'male-urinal-pouch': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'suction-canister': (p) => [
    rect(6, 8, 12, 13.5, R(2.5, p, 6)),
    rect(5, 5, 14, 3, R(1, p, 1.5)),
    path('M9 5L9 4C9 2.5 6 2.5 4 2.5'),
    path('M15 5L15 4C15 2.5 18 2.5 20 2.5'),
    path('M14 12L18 12'),
    path('M15.5 15L18 15'),
    path('M14 18L18 18'),
  ],
  'dialysis-machine': (p) => [
    rect(4, 3, 10, 15.5, R(2, p, 5)),
    rect(6.5, 5.5, 5, 4, R(1, p, 2)),
    round(9, 14, 2, p),
    rect(17, 7, 3.5, 9, R(1.75, p, 1.75)),
    path('M14 5L16.5 5C18 5 18.75 5.5 18.75 7'),
    path('M18.75 16L18.75 17C18.75 18.5 17 18.5 14 16'),
    path('M6 18.5L6 21'),
    path('M12 18.5L12 21'),
  ],
  'dialyzer-filter': (p) => [
    rect(7.5, 2.5, 9, 3.5, R(1, p, 1.75)),
    rect(7.5, 18, 9, 3.5, R(1, p, 1.75)),
    rect(8.5, 6, 7, 12, 0),
    path('M12 8L12 16'),
    path('M15.5 8.5L19 8.5'),
    path('M8.5 15.5L5 15.5'),
  ],
  'urinary-catheter': (p) => [
    path('M17 7L17 15C17 22.5 8 22.5 8 15L8 8'),
    rect(15.5, 3, 3, 4, R(1.5, p, 1.5)),
    round(17, 10, 2, p),
    pline(
      [
        [8, 11],
        [5.5, 8],
        [5.5, 3],
      ],
      [0, 1, 0],
      p,
    ),
    path('M8 8L8 3'),
  ],
  prostate: () => [
    path('M7 3C7 4 8 4.5 8.5 5C3.5 6 3.5 14 9 15L15 15C20.5 14 20.5 6 15.5 5C16 4.5 17 4 17 3'),
    path('M9 15C6 15.5 6.5 20 9.5 20C11 20 11.5 19 12 19C12.5 19 13 20 14.5 20C17.5 20 18 15.5 15 15'),
    path('M12 15L12 21.5'),
  ],
  bedpan: () => [
    path(
      'M8.5 4L15.5 4C19.5 4 21.5 7.5 21 11C20.5 14.5 17 15 14.5 15.5L14.5 18.5C14.5 20 9.5 20 9.5 18.5L9.5 15.5C7 15 3.5 14.5 3 11C2.5 7.5 4.5 4 8.5 4Z',
    ),
    path('M7.5 9C7.5 7.5 9.5 7 12 7C14.5 7 16.5 7.5 16.5 9C16.5 11 14.5 12 12 12C9.5 12 7.5 11 7.5 9Z'),
  ],
  cystoscope: (p) => [
    path('M5 19L14.88 9.12'),
    poly(
      [
        [13.11, 7.35],
        [17.35, 3.11],
        [20.89, 6.65],
        [16.65, 10.89],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M19.12 4.88L21 3'),
    path('M11 13L14.09 16.09'),
    round(15.5, 17.5, 2, p),
    path('M3 21L5 19'),
  ],
  'male-urinal-pouch': () => [
    path(
      'M3.5 14C3.5 11 6 10 9 10L13 9.5L16.5 4L21 7L18 12L18 17C18 19.5 16.5 20.5 14.5 20.5L7 20.5C5 20.5 3.5 19.5 3.5 17Z',
    ),
    path('M15.5 3L20.91 7.15'),
    path('M6.14 10.4C6 5 11 5 11 9.8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'suction-canister': P(7, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'dialysis-machine': P(8, ['flow'], rattle(3, [18.75, 11.5], 0.8), pop(2, [9, 14], 0.15)),
  'dialyzer-filter': P(6, ['flow'], rattle(3, [12, 12], 1)),
  'urinary-catheter': P(5, ['pulse'], pop(2, [17, 10], 0.15)),
  prostate: P(3, ['pulse'], pop([1, 2], [12, 18.25], 0.12)),
  bedpan: P(2, ['rattle'], rattle(ALL, [12, 19.63], 0.8)),
  cystoscope: P(6, ['press'], rattle(ALL, [12, 12], 0.8)),
  'male-urinal-pouch': P(3, ['rattle'], rattle(ALL, [12.25, 20.5], 0.8)),
}
