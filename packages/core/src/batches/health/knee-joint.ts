// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'knee-joint': 'health',
  intestines: 'health',
  'oxygen-tank': 'health',
  'hearing-aid': 'health',
  'dental-mirror': 'health',
}

export const recipes: Record<string, Recipe> = {
  'knee-joint': () => [
    path(
      'M8.5 2.5C8.8 6 9.5 7.5 8 9C6 11 6.5 14 9 14C10.5 14 11 13 12 13S13.5 14 15 14C17.5 14 18 11 16 9C14.5 7.5 15.2 6 15.5 2.5',
    ),
    path(
      'M8.5 21.5C8.8 20 8.8 19 7.8 18.2C6.5 17.2 7 16.5 8.5 16.5H15.5C17 16.5 17.5 17.2 16.2 18.2C15.2 19 15.2 20 15.5 21.5',
    ),
  ],
  intestines: (p) => [
    path(
      'M8 21.5V18.5H6C4.5 18.5 3.5 17.5 3.5 16V6C3.5 4.5 4.5 3.5 6 3.5H18C19.5 3.5 20.5 4.5 20.5 6V16C20.5 17.5 19.5 18.5 18 18.5H15V21.5',
    ),
    pline(
      [
        [7, 7.5],
        [17, 7.5],
        [17, 11],
        [7, 11],
        [7, 14.5],
        [16, 14.5],
      ],
      [0, 1.75, 1.75, 1.75, 1.75, 0],
      p,
    ),
  ],
  'oxygen-tank': (p) => [
    path('M6.5 20V11.5C6.5 9 9 7.5 12 7.5S17.5 9 17.5 11.5V20C17.5 21 17 21.5 16 21.5H8C7 21.5 6.5 21 6.5 20Z'),
    path('M12 7.5L12 3'),
    path('M8.5 3L15.5 3'),
    round(10.5, 14, 2, p),
    path('M13.5 16.2C13.5 15.3 15.5 15.3 15.5 16.3C15.5 17 14.2 17.6 13.5 18.5H15.5'),
  ],
  'hearing-aid': () => [
    path(
      'M14.5 3.5C18 3.5 20 7 20 11.5C20 16.5 17.5 20.5 15 20.5C13 20.5 12 18.5 13.5 16C15 13.5 15 10.5 13 8C11.3 6 12 3.5 14.5 3.5Z',
    ),
    path('M12.2 4.8C9 3.5 5.5 6 5.5 10V14'),
    path('M3 17.5C3 15.5 4 14 5.5 14S8 15.5 8 17.5Z'),
    path('M17 9L17.5 12'),
  ],
  'dental-mirror': (p) => [
    round(16, 7, 4, p),
    path('M16 11L16 12L11.42 14.57'),
    poly(
      [
        [10.12, 13.26],
        [12.6, 15.73],
        [6.23, 22.1],
        [3.76, 19.62],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
    path('M14.5 7C14.5 6.2 15.2 5.5 16 5.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'knee-joint': P(2, ['swing'], swing(1, [12, 15], 8)),
  intestines: P(2, ['squirm'], pop(1, [12, 11], 0.08)),
  'oxygen-tank': P(5, ['hiss'], rattle(ALL, [12, 21.5], 0.8)),
  'hearing-aid': P(4, ['swing'], swing(ALL, [11.5, 3.5], 6)),
  'dental-mirror': P(4, ['swing'], swing(ALL, [4.48, 21.37], 8)),
}
