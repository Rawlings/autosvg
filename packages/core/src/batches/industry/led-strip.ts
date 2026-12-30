// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, pop, press, pulse, rattle, swing, wave } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'led-strip': 'industry',
  'transformer-coil': 'industry',
  'toroidal-coil': 'industry',
  inductor: 'industry',
  potentiometer: 'industry',
  'crystal-oscillator': 'industry',
  'integrated-circuit': 'industry',
  microcontroller: 'industry',
  'heat-sink': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'led-strip': (p) => [
    rect(2.5, 11, 19, 7, R(1.5, p, 3.5)),
    dot(7, 14.5),
    dot(12, 14.5),
    dot(17, 14.5),
    path('M7 8V5.5M12 8V5.5M17 8V5.5'),
  ],
  'transformer-coil': () => [
    path('M4.5 4.5c4 0 4 5 0 5c4 0 4 5 0 5c4 0 4 5 0 5'),
    path('M19.5 4.5c-4 0-4 5 0 5c-4 0-4 5 0 5c-4 0-4 5 0 5'),
    path('M10.75 4L10.75 20'),
    path('M13.25 4L13.25 20'),
  ],
  'toroidal-coil': (p) => [
    round(12, 11, 8, p),
    round(12, 11, 3, p),
    path('M4 11h5M15 11h5M12 3v5M6.34 5.34L9.88 8.88M17.66 5.34L14.12 8.88'),
    path('M9.5 18.5L9.5 21.5M14.5 18.5L14.5 21.5'),
  ],
  inductor: (p) => [
    rect(5.5, 2.5, 13, 4, R(1.5, p, 2)),
    rect(5.5, 15, 13, 4, R(1.5, p, 2)),
    path('M7.5 6.5L7.5 15M16.5 6.5L16.5 15'),
    path('M7.5 10.5l9-1.5M7.5 12.5l9-1.5'),
    path('M9.5 19L9.5 21.5M14.5 19L14.5 21.5'),
  ],
  potentiometer: (p) => [
    round(12, 12.5, 6.5, p),
    round(12, 12.5, 2, p),
    rect(10, 2.5, 4, 3.5, R(1, p, 1.75)),
    path('M8 17.5v4M12 19v2.5M16 17.5v4'),
  ],
  'crystal-oscillator': () => [
    path('M6.5 15V8a5 5 0 0 1 5-5h1a5 5 0 0 1 5 5v7'),
    path('M4.5 15L19.5 15'),
    path('M9.5 15L9.5 21.5'),
    path('M14.5 15L14.5 21.5'),
    path('M9 10c1-3 2-3 3 0s2 3 3 0'),
  ],
  'integrated-circuit': (p) => [
    rect(7, 3, 10, 18, R(2, p, 5)),
    path('M10 3C10 5.7 14 5.7 14 3'),
    path('M3.5 7H7M3.5 12H7M3.5 17H7'),
    path('M17 7h3.5M17 12h3.5M17 17h3.5'),
  ],
  microcontroller: (p) => [
    rect(5.5, 5.5, 13, 13, R(2, p, 6.5)),
    rect(9.5, 9.5, 5, 5, R(1, p, 2.5)),
    path('M9 2.5v3M12 2.5v3M15 2.5v3M9 18.5v3M12 18.5v3M15 18.5v3'),
    path('M2.5 9h3M2.5 12h3M2.5 15h3M18.5 9h3M18.5 12h3M18.5 15h3'),
  ],
  'heat-sink': (p) => [
    rect(3, 16.5, 18, 4, R(1, p, 2)),
    path('M4.5 16.5L4.5 4.5M9.5 16.5L9.5 4.5M14.5 16.5L14.5 4.5M19.5 16.5L19.5 4.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'led-strip': P(5, ['flicker'], flicker(4, [12, 6.75])),
  'transformer-coil': P(
    4,
    ['hum'],
    on([0, 1], [12, 12], pulse(1, { t: 0, w: 0.6, y: -1 })),
    on([2, 3], [12, 12], wave(1, { t: 0.3, w: 0.7, n: 3, y: 1 })),
  ),
  'toroidal-coil': P(4, ['hum'], rattle(ALL, [12, 12.25], 0.8)),
  inductor: P(5, ['hum'], rattle(ALL, [12, 21.5], 0.8)),
  potentiometer: P(4, ['turn'], swing([1, 2], [12, 12.5], 12)),
  'crystal-oscillator': P(5, ['pulse'], pop(4, [12, 10], 0.15)),
  'integrated-circuit': P(4, ['press'], press(ALL, [12, 21], 1)),
  microcontroller: P(4, ['pulse'], pop(ALL, [12, 12], 0.08)),
  'heat-sink': P(2, ['rise'], lift(1, [12, 16.5], 1)),
}
