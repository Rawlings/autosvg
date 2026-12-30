// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pulse, wave } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'eyebrow-brush': 'beauty',
  'false-eyelash': 'beauty',
  'liquid-eyeliner': 'beauty',
  'setting-spray': 'beauty',
  'makeup-bag': 'beauty',
  'brush-roll': 'beauty',
  'lip-print': 'beauty',
  'nail-file': 'beauty',
}

export const recipes: Record<string, Recipe> = {
  'eyebrow-brush': () => [
    path('M2.5 9.5C6.5 4 13.5 2.5 21.5 6.5C15 6.5 8 7 2.5 9.5Z'),
    path('M2.5 17.5L10 17.5'),
    path('M10 17.5L11.5 14.5L14 20.5L16.5 14.5L19 20.5L21.5 17.5L19 14.5L16.5 20.5L14 14.5L11.5 20.5Z'),
  ],
  'false-eyelash': () => [
    path('M3 17C7 10 17 10 21 17C16 14 8 14 3 17Z'),
    path('M5.57 13.98L3 10.5M9 12.1L8 7.5M12.5 11.75L13 7M15.95 12.5L18 8.5M19 14.6L21.25 11.5'),
  ],
  'liquid-eyeliner': (p) => [
    rect(4, 11.5, 7, 10, R(2, p, 3.5)),
    rect(5.5, 8.5, 4, 3, R(0.75, p, 1.5)),
    rect(14, 2.5, 5, 9, R(1.5, p, 2.5)),
    path('M16.5 11.5V14'),
    path('M16.5 14C18 15.5 17.5 18.5 16.5 21.5C15.5 18.5 15 15.5 16.5 14Z'),
  ],
  'setting-spray': (p) => [
    rect(3, 10, 10, 11.5, R(3, p, 5)),
    rect(6, 7.5, 4, 2.5, R(0.5, p, 1.25)),
    path('M5 3.5L11 3.5L11 7.5L6 7.5L6 5.5L5 5.5Z'),
    dot(14.5, 5),
    dot(17.5, 3.5),
    dot(18, 7),
    dot(20.5, 5.5),
  ],
  'makeup-bag': (p) => [
    poly(
      [
        [3.5, 10.5],
        [20.5, 10.5],
        [19.25, 21.5],
        [4.75, 21.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M4 14.5L20 14.5'),
    poly(
      [
        [7, 10.5],
        [7, 5],
        [10, 3],
        [10, 10.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M16 10.5V7.5M13.75 7.5C13.75 4.5 14.5 3 16 2.5C17.5 3 18.25 4.5 18.25 7.5Z'),
  ],
  'brush-roll': (p) => [
    rect(2.5, 11, 19, 10.5, R(2, p, 5.25)),
    path('M2.5 15L21.5 15'),
    path('M6.5 11V8M12 11V7M17.5 11V8M9.25 15V21.5M14.75 15V21.5'),
    path(
      'M6.5 8C4 6.5 4.5 3.5 6.5 2.5C8.5 3.5 9 6.5 6.5 8ZM10.5 7V4C10.5 2.5 13.5 2.5 13.5 4V7ZM15.75 8V5L19.25 2.5V8Z',
    ),
  ],
  'lip-print': () => [
    path(
      'M2.5 10.5C5 7.5 7 5 9.25 5C10.5 5 11 6.5 12 6.5S13.5 5 14.75 5C17 5 19 7.5 21.5 10.5C18 10 15 11 12 11S6 10 2.5 10.5Z',
    ),
    path('M3.5 14C6.5 13.5 9 14.5 12 14.5S17.5 13.5 20.5 14C18.5 18 15.5 19.5 12 19.5S5.5 18 3.5 14Z'),
    path('M7.75 7.25L8.5 9.5'),
    path('M16.25 7.25L15.5 9.5'),
    path('M9 15.5L8.5 17.75'),
    path('M15 15.5L15.5 17.75'),
  ],
  'nail-file': (p) => [
    poly(
      [
        [2.79, 6.09],
        [20.52, 2.97],
        [21.21, 6.91],
        [3.48, 10.03],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M7.5 21.5V15C7.5 12.5 9.5 11 12 11S16.5 12.5 16.5 15V21.5'),
    path('M10 17.5V15.5C10 14.25 11 13.75 12 13.75S14 14.25 14 15.5V17.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'eyebrow-brush': P(
    3,
    ['comb'],
    on([1, 2], [12, 17.5], wave(1, { n: 2, x: 0.9 })),
    on(0, [2.5, 6.87], pulse(1, { t: 0.3, w: 0.7, s: 0.05 })),
  ),
  'false-eyelash': P(
    2,
    ['flutter'],
    on(ALL, [12.13, 12], pulse(1, { t: 0, w: 0.5, y: 1.2 })),
    on(1, [12.13, 14.6], pulse(1, { t: 0.3, w: 0.6, v: -0.12 })),
  ),
  'liquid-eyeliner': P(
    5,
    ['dip'],
    on([2, 3, 4], [16.5, 12], pulse(1, { t: 0, w: 0.8, y: 1.2 })),
    on(0, [7.5, 21.5], pulse(1, { t: 0.4, w: 0.6, s: 0.04 })),
  ),
  'setting-spray': P(
    7,
    ['spray'],
    on(2, [8, 5.5], pulse(1, { t: 0, w: 0.5, y: 1 })),
    on([3, 4, 5, 6], [11, 5], pulse(1, { t: 0.3, w: 0.7, s: 0.15 })),
  ),
  'makeup-bag': P(
    4,
    ['zip'],
    on([2, 3], [12.62, 10.5], pulse(1, { t: 0, w: 0.7, y: -1 })),
    on(1, [12, 14.5], pulse(1, { t: 0.3, w: 0.6, x: 1 })),
  ),
  'brush-roll': P(
    4,
    ['lift'],
    on([2, 3], [12.03, 12], pulse(1, { t: 0, w: 0.7, y: -0.8 })),
    on(1, [12, 15], pulse(1, { t: 0.3, w: 0.6, y: 0.8 })),
  ),
  'lip-print': P(
    6,
    ['kiss'],
    on([0, 2, 3], [12, 8], pulse(1, { t: 0, w: 0.6, y: -0.8 })),
    on([1, 4, 5], [12, 16.68], pulse(1, { t: 0.3, w: 0.6, y: 0.8 })),
  ),
  'nail-file': P(
    3,
    ['file'],
    on(0, [12, 6.5], wave(1, { n: 2, x: 1.2 })),
    on(2, [12, 15.63], pulse(1, { t: 0.3, w: 0.6, s: 0.08 })),
  ),
}
