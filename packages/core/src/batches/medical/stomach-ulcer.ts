// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, pulse, rattle, swing, wave } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'stomach-ulcer': 'medical',
  gallstone: 'medical',
  'ostomy-bag': 'medical',
  'biopsy-forceps': 'medical',
  'enema-bulb': 'medical',
  'digestive-system': 'medical',
  'gastric-band': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'stomach-ulcer': () => [
    path('M8 3L8 8C8 11 6 12 4.5 14.5C3 18 6 21 11 21C16.5 21 20.5 17 20.5 12C20.5 8 14.5 6.5 11.5 9.5L11.5 3'),
    path(
      'M13 11.5L14 13.5L16 12.8L15.5 15L17.5 16L15.2 16.8L15.5 19L13.5 17.8L12 19.3L11.3 17.2L9 17.3L10.5 15.5L9.3 13.5L11.8 13.8Z',
    ),
  ],
  gallstone: (p) => [
    path('M13 6.5C19 7 21 11.5 19.5 16C18 21 11.5 23 7 20C3 17 4 13 7 11.5C10 10 10.5 8 13 6.5Z'),
    path('M13 6.5C13.5 4.5 15 4 16.5 4C18 4 19 3.5 19 2.5'),
    round(9.5, 16.5, 2, p),
    round(14.5, 16, 1.5, p),
    round(13.5, 11.5, 1, p),
  ],
  'ostomy-bag': (p) => [
    round(12, 7.5, 4.5, p),
    round(12, 7.5, 1.5, p),
    path(
      'M8 9.5C6 11.5 5.5 13.5 5.5 15C5.5 18 7.5 18.5 9.5 18.5L14.5 18.5C16.5 18.5 18.5 18 18.5 15C18.5 13.5 18 11.5 16 9.5',
    ),
    rect(9.5, 18.5, 5, 2.5, R(1, p, 1.25)),
  ],
  'biopsy-forceps': (p) => [
    round(4.5, 17, 2, p),
    round(7, 19.5, 2, p),
    path('M6.46 16.61L15.5 8'),
    path('M15.5 8C13.5 6 14.5 3.5 17.5 3'),
    path('M15.5 8C17.5 10 20 9.5 21 6.5'),
  ],
  'enema-bulb': (p) => [
    round(12, 16, 5.5, p),
    path('M10.5 10.7L11.3 3.5C11.4 2.5 12.6 2.5 12.7 3.5L13.5 10.7'),
    path('M8.5 9L15.5 9'),
  ],
  'digestive-system': () => [
    path('M10 2.5L10 6C10 9 5 7.5 5 11C5 13.5 10 13.5 13 12C17 10 18 6.5 15 6C13.5 6 13 6.5 13 7.5'),
    path(
      'M4 21.5L4 17.5C4 16 5 15.5 6.5 15.5L17.5 15.5C19 15.5 20 16 20 17.5L20 20C20 21 19 21.5 17.5 21.5L15.58 21.5',
    ),
    path('M8 18.5L14.5 18.5C16.5 18.5 16.5 21.5 14.5 21.5L8.5 21.5'),
  ],
  'gastric-band': (p) => [
    path('M7 3.5L7 9C7 12 5 13 3.5 15.5C2 18.5 5 21.5 9 21.5C14 21.5 17.5 19 17.5 15C17.5 11 13 9 10.5 11L10.5 3.5'),
    poly(
      [
        [5.75, 8.72],
        [13.27, 11.46],
        [12.25, 14.28],
        [4.73, 11.54],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M12.8 13C15 10 18 10 18.5 7'),
    round(18.5, 5, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'stomach-ulcer': P(2, ['pulse'], pop(1, [13, 16], 0.15)),
  gallstone: P(5, ['rattle'], rattle([2, 3, 4], [11.75, 14.5], 0.8)),
  'ostomy-bag': P(4, ['swing'], swing(ALL, [12, 3], 5)),
  'biopsy-forceps': P(
    5,
    ['press'],
    on(3, [15.5, 8], pulse(1, { t: 0, w: 0.6, r: 14 }), wave(1, { n: 2, r: 3 })),
    on(4, [15.5, 8], pulse(1, { t: 0.1, w: 0.6, r: -14 })),
  ),
  'enema-bulb': P(3, ['press'], pop(0, [12, 10.5], 0.1)),
  'digestive-system': P(3, ['press'], pop(ALL, [12, 12], 0.06)),
  'gastric-band': P(4, ['press'], pop(1, [9, 11.5], 0.12)),
}
