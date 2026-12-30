// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, rattle, swing, wave } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'lever-fulcrum': 'science',
  'block-and-tackle': 'science',
  'spring-scale': 'science',
  'force-meter': 'science',
  slinky: 'science',
  gyroscope: 'science',
  'foucault-pendulum': 'science',
  'torsion-balance': 'science',
  'bar-magnet': 'science',
  'horseshoe-magnet': 'science',
}

export const recipes: Record<string, Recipe> = {
  'lever-fulcrum': (p) => [
    poly(
      [
        [12, 13.5],
        [16, 20.5],
        [8, 20.5],
      ],
      [1, 1, 1],
      p,
    ),
    path('M3 10.5L21 16.5'),
    poly(
      [
        [5.52, 3.44],
        [11.21, 5.33],
        [9.16, 11.5],
        [3.47, 9.6],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  'block-and-tackle': (p) => [
    path('M6 2.5L17 2.5'),
    round(10, 6.5, 2.5, p),
    path('M10 2.5L10 6.5'),
    path('M7.5 6.5v7M12.5 6.5v7'),
    round(10, 13.5, 2.5, p),
    path('M10 16L10 18.5'),
    path('M12.5 6.5L19 16'),
    rect(6.5, 18.5, 7, 3, R(1, p, 1.5)),
  ],
  'spring-scale': (p) => [
    round(12, 4.5, 2, p),
    rect(8, 6.5, 8, 10, R(2, p, 4)),
    path('M8 10L11 10'),
    path('M8 13L11 13'),
    path('M12 16.5v2a2 2 0 1 1-4 0'),
  ],
  'force-meter': (p) => [
    rect(6, 9.5, 12, 12, R(2.5, p, 6)),
    rect(8.5, 12, 7, 4, R(1, p, 2)),
    path('M12 9.5L12 6'),
    path('M12 6c2 0 2-3 0-3s-1.8 1.4-1.8 1.4'),
    dot(10, 19),
    dot(14, 19),
  ],
  slinky: () => [
    path('M3 18.5L3 12.5A9 9 0 0 1 21 12.5L21 18.5'),
    path('M9 18.5L9 12.5A3 3 0 0 1 15 12.5L15 18.5'),
    path('M3 18.5C3 20 4.3 21 6 21S9 20 9 18.5S7.7 16 6 16S3 17 3 18.5Z'),
    path('M15 18.5C15 20 16.3 21 18 21S21 20 21 18.5S19.7 16 18 16S15 17 15 18.5Z'),
    path('M3 12.5L9 12.5M15 12.5L21 12.5M12 3.5L12 9.5M5.6 6.1L9.9 10.4M18.4 6.1L14.1 10.4'),
  ],
  gyroscope: (p) => [
    round(12, 10.5, 8, p),
    path('M4 10.5c0 1.7 3.6 3 8 3s8-1.3 8-3-3.6-3-8-3-8 1.3-8 3z'),
    path('M12 2.5L12 18.5'),
    path('M12 18.5L12 21.5'),
    path('M8 21.5L16 21.5'),
  ],
  'foucault-pendulum': () => [
    path('M8 2.5L16 2.5'),
    path('M12 2.5L12 11'),
    path('M9.5 13.5a2.5 2.5 0 0 1 5 0L12 17z'),
    path('M3 18C3 19.9 7 21.5 12 21.5S21 19.9 21 18'),
    path('M4 14.5L4 16'),
    path('M20 14.5L20 16'),
  ],
  'torsion-balance': (p) => [
    path('M8 2.5L16 2.5'),
    path('M12 2.5L12 13'),
    path('M6.5 13L17.5 13'),
    round(4.5, 13, 2, p),
    round(19.5, 13, 2, p),
    path('M7 18c1.5 1.5 3 2 5 2s3.5-.5 5-2'),
    path('M17 18h-2.5M17 18v2.5'),
  ],
  'bar-magnet': (p) => [
    rect(2.5, 7.5, 19, 9, R(1.5, p, 4.5)),
    path('M12 7.5L12 16.5'),
    path('M5.5 14.5L5.5 9.5L8.5 14.5L8.5 9.5'),
    path(
      'M18.5 10.2C18 9.7 17.6 9.5 17 9.5C16.1 9.5 15.5 10 15.5 10.7C15.5 12.4 18.5 11.7 18.5 13.3C18.5 14 17.9 14.5 17 14.5C16.3 14.5 15.8 14.2 15.4 13.7',
    ),
  ],
  'horseshoe-magnet': () => [
    path('M4 3.5h5V12a3 3 0 0 0 6 0V3.5h5V12a8 8 0 0 1-16 0z'),
    path('M4 8L9 8'),
    path('M15 8L20 8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'lever-fulcrum': P(3, ['swing'], swing([1, 2], [12, 13.5], 8)),
  'block-and-tackle': P(8, ['lift'], lift([4, 5, 7], [10, 16.25], 1)),
  'spring-scale': P(5, ['bounce'], lift(4, [10, 16.5], 1)),
  'force-meter': P(6, ['press'], press([2, 3], [11.85, 3], 1)),
  slinky: P(5, ['bounce'], pop(ALL, [12, 21], 0.08)),
  gyroscope: P(5, ['turn'], on(1, [12, 10.5], pulse(1, { h: -0.3 }))),
  'foucault-pendulum': P(6, ['swing'], swing([1, 2], [12, 2.5], 14)),
  'torsion-balance': P(
    7,
    ['swing'],
    on([2, 3, 4], [12, 13], wave(1, { n: 2, h: -0.2 })),
    on([5, 6], [12, 19.25], pulse(1, { t: 0.3, w: 0.6, x: 1 })),
  ),
  'bar-magnet': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'horseshoe-magnet': P(3, ['rattle'], rattle(ALL, [12, 11.75], 0.8)),
}
