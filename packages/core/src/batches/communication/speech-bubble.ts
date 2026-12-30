// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, pulse, stagger } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'speech-bubble': 'communication',
  'thought-bubble': 'communication',
  'chat-dots': 'communication',
  'voice-message': 'communication',
}

export const recipes: Record<string, Recipe> = {
  'speech-bubble': () => [
    path(
      'M12 4C17 4 21 7.4 21 11.5S17 19 12 19C10.8 19 9.6 18.8 8.6 18.4L3.5 20L5.2 15.8C3.8 14.6 3 13.1 3 11.5C3 7.4 7 4 12 4Z',
    ),
  ],
  'thought-bubble': (p) => [
    path(
      'M7.5 15C4.5 15.5 2.5 13.5 2.5 11.5C2.5 10 3.5 8.8 5 8.5C4.5 5 8 3 11 4.5C13 2 17.5 2.5 18.5 5.5C21 6 22 8 21.5 10C21 12 19 13 17 12.5C15.5 15.5 11 16 7.5 15Z',
    ),
    round(6.5, 18.5, 1.5, p),
    dot(3.5, 21),
  ],
  'chat-dots': (p) => [
    poly(
      [
        [3.5, 4],
        [21, 4],
        [21, 17],
        [8.5, 17],
        [3.5, 21],
      ],
      [2.5, 2.5, 2.5, 2.5, 2.5],
      p,
    ),
    dot(8, 10.5),
    dot(12, 10.5),
    dot(16.5, 10.5),
  ],
  'voice-message': (p) => [
    poly(
      [
        [3.5, 4],
        [21, 4],
        [21, 17],
        [8.5, 17],
        [3.5, 21],
      ],
      [2.5, 2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M7.5 9.5L7.5 11.5'),
    path('M10.5 7.5L10.5 13.5'),
    path('M13.5 8.5L13.5 12.5'),
    path('M16.5 9.5L16.5 11.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'speech-bubble': P(1, ['pop'], pop(ALL, [12, 12], 0.1)),
  'thought-bubble': P(3, ['float'], lift(0, [12.06, 9.18], 1)),
  'chat-dots': P(4, ['type'], ...stagger([1, 2, 3], { x: 0, y: -1.5 })),
  'voice-message': P(
    5,
    ['talk'],
    on([1, 3], [10.5, 10.5], pulse(1, { s: 0.3 })),
    on([2, 4], [13.5, 10.5], pulse(1, { t: 0.4, w: 0.6, s: 0.3 })),
  ),
}
