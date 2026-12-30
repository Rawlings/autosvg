// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, press, ramp, rattle, stagger, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'throttle-body': 'transport',
  'intake-manifold': 'transport',
  'exhaust-manifold': 'transport',
  turbocharger: 'transport',
  supercharger: 'transport',
  intercooler: 'transport',
  'catalytic-converter': 'transport',
  muffler: 'transport',
  'engine-block': 'transport',
  'cylinder-head': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'throttle-body': (p) => [
    rect(2.5, 2.5, 19, 19, R(4.5, p, 9.5)),
    round(12, 12, 5.5, p),
    path('M8.1 15.9L15.9 8.1'),
    dot(6, 6),
    dot(18, 18),
    dot(12, 12),
  ],
  'intake-manifold': (p) => [
    rect(3, 3, 18, 6, R(3, p, 3)),
    path('M5 8.85L5 14C5 17 6 18 8 21M10 9L10 14C10 17 11 18 12 21M15 9L15 14C15 17 16 18 17 21'),
    path('M5 21L20 21'),
  ],
  'exhaust-manifold': () => [
    path('M3 3L21 3'),
    path('M5 3C5 11 11 10 11 17L11 21.5L15 21.5L15 17C15 10 19 11 19 3'),
    path('M10 3c0 5 3 5 3 9'),
    path('M14 3C14 6 14 7 12.39 9.31'),
  ],
  turbocharger: (p) => [
    path('M12 21.5A9.5 9.5 0 1 1 21.5 12L21.5 3L15 3L15 5.5'),
    round(12, 12, 5, p),
    path('M12 12C9.5 12 8.5 9.5 10.42 7.26M12 12C14.5 12 15.5 14.5 13.58 16.74'),
    path('M12 12C12 14.5 9.5 15.5 7.26 13.58M12 12C12 9.5 14.5 8.5 16.74 10.42'),
  ],
  supercharger: (p) => [
    poly(
      [
        [7, 2.5],
        [17, 2.5],
        [16, 6.5],
        [8, 6.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(3.5, 6.5, 17, 6.5, R(2, p, 3.25)),
    round(8, 18.5, 3, p),
    round(17, 18.5, 2, p),
    path('M8 15.5L17 16.5'),
    path('M8 21.5L17 20.5'),
    path('M9.5 4.5L14.5 4.5'),
  ],
  intercooler: (p) => [
    rect(6, 6, 12, 12, R(1, p, 6)),
    path('M9 6L9 18'),
    path('M12 6L12 18'),
    path('M15 6L15 18'),
    path('M6 8H3v-4'),
    path('M18 16h3v4'),
  ],
  'catalytic-converter': () => [
    path('M2.5 10.5L5 10.5L8 6.5L16 6.5L19 10.5L21.5 10.5L21.5 13.5L19 13.5L16 17.5L8 17.5L5 13.5L2.5 13.5Z'),
    path('M10 10L10 14'),
    path('M14 10L14 14'),
  ],
  muffler: (p) => [
    rect(5.5, 8, 11.5, 8, R(4, p, 4)),
    path('M2.5 12L5.5 12'),
    path('M17 12L18.5 12'),
    path('M20.5 8C22 9.5 22 10.5 20.5 12S19 14.5 20.5 16'),
    path('M9.5 8L9.5 16'),
  ],
  'engine-block': (p) => [
    path('M2.5 10L2.5 17'),
    path('M2.5 13.5L5 13.5'),
    poly(
      [
        [5, 10],
        [8, 10],
        [10, 8],
        [15, 8],
        [17, 10.5],
        [19, 10.5],
        [19, 12.5],
        [21.5, 12.5],
        [21.5, 19],
        [19, 19],
        [19, 17],
        [17, 17],
        [17, 20],
        [9.5, 20],
        [7.5, 17.5],
        [5, 17.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M12 8L12 5'),
    path('M9 5L15 5'),
  ],
  'cylinder-head': () => [
    path(
      'M2.5 8.5L21.5 8.5L21.5 19.5L19.5 19.5C19.5 14.5 12.5 14.5 12.5 19.5L11.5 19.5C11.5 14.5 4.5 14.5 4.5 19.5L2.5 19.5Z',
    ),
    path('M8 4.5L8 15.75'),
    path('M16 4.5L16 15.75'),
    path('M5.93 16.5L10.07 16.5'),
    path('M13.93 16.5L18.07 16.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'throttle-body': withStates(P(6, ['turn', 'open'], swing(2, [12, 12], 40), on(2, [12, 12], ramp(2, { r: -45 }))), [
    'open',
  ]),
  'intake-manifold': P(3, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'exhaust-manifold': P(4, ['rattle'], rattle(ALL, [12, 12.25], 0.8)),
  turbocharger: P(4, ['spin'], swing([2, 3], [12, 12], 45)),
  supercharger: P(7, ['spin'], swing(2, [8, 18.5], 40)),
  intercooler: P(6, ['flow'], ...stagger([1, 2, 3], { x: 0, y: 1 })),
  'catalytic-converter': P(3, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  muffler: P(5, ['rattle'], rattle(ALL, [12.06, 12], 0.8)),
  'engine-block': P(5, ['rattle'], rattle(ALL, [12, 12.5], 0.8)),
  'cylinder-head': P(5, ['press'], press([1, 3], [8, 10.5], 1)),
}
