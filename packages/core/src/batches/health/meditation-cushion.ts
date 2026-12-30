// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, swing } from '../../poses/dsl.ts'
import { dot, path, pline, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'meditation-cushion': 'health',
  'breathing-wave': 'health',
  'heartbeat-hand': 'health',
  'thought-bubble-scribble': 'health',
  'mind-maze': 'health',
  'yin-yang': 'health',
  'open-hands-heart': 'health',
  'umbrella-over-head': 'health',
  'figure-hugging-knees': 'health',
  'figure-under-cloud': 'health',
}

export const recipes: Record<string, Recipe> = {
  'meditation-cushion': () => [
    path('M6 9C6 7.3 8.7 6 12 6S18 7.3 18 9S15.3 12 12 12S6 10.7 6 9Z'),
    path('M6 9C4 10 2.5 12 2.5 14C2.5 17 6.8 19 12 19S21.5 17 21.5 14C21.5 12 20 10 18 9'),
    path('M8 11.29C7 13.5 7 16 8 18.56'),
    path('M12 12v7'),
    path('M16 11.29C17 13.5 17 16 16 18.56'),
  ],
  'breathing-wave': (p) => [
    path('M2.5 16.5C5.5 16.5 5 8.5 8 8.5'),
    round(10, 8.5, 2, p),
    path('M12 8.5C15.4 8.5 15 17.5 18 17.5C20 17.5 20.2 13 21.5 12'),
  ],
  'heartbeat-hand': (p) => [
    pline(
      [
        [3, 6.5],
        [8, 6.5],
        [10, 2.5],
        [13.5, 10.5],
        [15.5, 6.5],
        [21, 6.5],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M3 16.5L5.5 16.5L8 14.5L13.5 14.5C15.5 14.5 15.5 17.5 13.5 17.5L10.5 17.5'),
    path('M13.5 17.5L18.5 14C20.2 12.9 21.7 15 20.3 16.3L16 20C15.4 20.6 14.5 21 13.5 21L3 21'),
  ],
  'thought-bubble-scribble': (p) => [
    path(
      'M8 16C5.5 16 3.5 14.5 3.5 12C3.5 10.5 4.3 9.3 5.5 8.7C5.5 5.5 8 3.5 10.5 4C11.5 3 13 2.5 14.5 2.5C17 2.5 18.7 4 19.2 6C20.7 6.7 21.5 8 21.5 9.7C21.5 11.9 20 13.4 18 13.7C17 15.5 15 16.5 13 16C11.5 17 9.5 16 8 16Z',
    ),
    path('M8 11C8 8 12 8 11.5 11S8.5 12 10.5 10S15.5 7.5 15 10.5S12 12.5 13.5 10.5S17 9 17 11'),
    round(6, 18.5, 1, p),
    dot(3.5, 21),
  ],
  'mind-maze': () => [
    path(
      'M9 21.5L9 18.5L7 18.5C5.8 18.5 5 17.5 5.2 16.5L5.5 14L3.5 14L5.5 10C7 7 8.5 2.5 13 2.5C17.8 2.5 20.8 5.8 20.8 10C20.8 13 19.5 15 17.5 16.5L17.5 21.5',
    ),
    path('M13 14A4.5 4.5 0 1 1 17.5 9.5'),
    path('M13 11.5A2 2 0 1 0 11 9.5'),
  ],
  'yin-yang': (p) => [
    round(12, 12, 9.5, p),
    path('M12 2.5A4.75 4.75 0 0 1 12 12A4.75 4.75 0 0 0 12 21.5'),
    round(12, 7.5, 1, p),
    round(12, 17, 1, p),
  ],
  'open-hands-heart': () => [
    path('M12 10.5S8 8.2 8 5.5A2.1 2.1 0 0 1 12 4.6A2.1 2.1 0 0 1 16 5.5C16 8.2 12 10.5 12 10.5Z'),
    path('M9.5 21.5L9.5 17C9.5 16 9.1 15.4 8.5 14.8L5.5 12C4.7 11.3 3.5 12.2 4.1 13.2'),
    path('M5.5 12L5.5 9C5.5 7.3 3 7.3 3 9L3 15C3 16 3.4 16.8 4 17.5L5.5 19L5.5 21.5'),
    path('M14.5 21.5L14.5 17C14.5 16 14.9 15.4 15.5 14.8L18.5 12C19.3 11.3 20.5 12.2 19.9 13.2'),
    path('M18.5 12L18.5 9C18.5 7.3 21 7.3 21 9L21 15C21 16 20.6 16.8 20 17.5L18.5 19L18.5 21.5'),
  ],
  'umbrella-over-head': (p) => [
    path('M3 9.5C3.5 5.5 7.5 2.5 12 2.5S20.5 5.5 21 9.5Z'),
    path('M17 9.5L17 17.5'),
    round(10, 14, 2.5, p),
    path('M5 21.5C5 18.7 7.2 17 10 17S15 18.7 15 21.5'),
  ],
  'figure-hugging-knees': (p) => [
    round(9.5, 5.5, 2.5, p),
    path('M8 10C5.5 12.5 4.5 16.5 4.5 21L8 21L13 12.5L17 21L20 21'),
    path('M8.3 11.5C9.3 15.5 12 18 16 16.5'),
  ],
  'figure-under-cloud': (p) => [
    path(
      'M7 10C5 10 3.5 8.8 3.5 7S5 4 7 4.2C8 2.8 10 2 12 2.5C13.8 2.9 15 4 15.5 5.3C18 4.7 20.5 6 20.5 7.8C20.5 9.2 19.2 10 17.5 10Z',
    ),
    round(12, 14.5, 2.5, p),
    path('M7 21.5C7 19 9.2 17.5 12 17.5S17 19 17 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'meditation-cushion': P(5, ['press'], press(ALL, [12, 19], 1), on(0, [12, 9], pulse(1, { t: 0.2, w: 0.8, y: 0.6 }))),
  'breathing-wave': P(
    3,
    ['breathe'],
    on(1, [10, 8.5], pulse(1, { s: 0.3 })),
    on([0, 2], [12, 13], pulse(1, { t: 0.2, w: 0.8, y: -1 })),
  ),
  'heartbeat-hand': P(3, ['beat'], on(0, [12, 6.5], pulse(1, { t: 0, w: 0.5, s: 0.1 })), lift([1, 2], [11.93, 21], 1)),
  'thought-bubble-scribble': P(4, ['wobble'], swing(1, [12.5, 10.45], 10), pop([2, 3], [5, 19.5], 0.2)),
  'mind-maze': P(3, ['turn'], swing(1, [13, 9.5], 40), swing(2, [13, 9.5], -40)),
  'yin-yang': P(4, ['spin'], swing(ALL, [12, 12], 45)),
  'open-hands-heart': P(5, ['offer'], lift(0, [12, 10.5], 1.2)),
  'umbrella-over-head': P(4, ['shelter'], swing([0, 1], [17, 17.5], 6)),
  'figure-hugging-knees': P(3, ['rock'], swing(ALL, [7.5, 21], 6)),
  'figure-under-cloud': P(3, ['loom'], lift(0, [12, 6.18], -1)),
}
