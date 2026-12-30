// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, pulse, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  stopwatch: 'instruments',
  'vernier-scale': 'instruments',
  'dial-indicator': 'instruments',
  barometer: 'instruments',
}

export const recipes: Record<string, Recipe> = {
  stopwatch: (p) => [
    round(12, 13.5, 7.5, p),
    path('M10 2.5L14 2.5'),
    path('M12 2.5L12 6'),
    path('M17.3 8.2L19 6.5'),
    path('M12 13.5L12 9.5'),
  ],
  'vernier-scale': (p) => [
    rect(2.5, 5, 19, 7, R(1, p, 3.5)),
    path('M6 5v3.5M10 5v3.5M14 5v3.5M18 5v3.5'),
    rect(5, 12, 13, 7, R(1, p, 3.5)),
    path('M8 12v3.5M11.5 12v3.5M15 12v3.5'),
  ],
  'dial-indicator': (p) => [
    round(12, 10, 6.5, p),
    dot(12, 10),
    path('M11.65 9.65L15 7.5'),
    path('M12 3.5L12 2.5'),
    path('M10 2.5L14 2.5'),
    rect(10.5, 16.5, 3, 2.5, R(0.5, p, 1.25)),
    path('M12 19L12 19.5'),
    round(12, 20.5, 1, p),
  ],
  barometer: (p) => [
    round(12, 13.5, 8, p),
    round(12, 4, 1.5, p),
    path('M12 8v1.5M6.5 13.5H8M16 13.5h1.5'),
    path('M8.1 17.4l.9-.9M15.9 17.4l-.9-.9'),
    path('M11.65 13.15L15 10.5'),
    dot(12, 13.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  stopwatch: P(5, ['tick'], swing(4, [12, 13.5], 40)),
  'vernier-scale': P(
    4,
    ['slide'],
    on([2, 3], [11.5, 15.5], pulse(1, { t: 0, w: 0.6, x: 2 }), pulse(1, { t: 0.6, w: 0.4, x: -0.6 })),
  ),
  'dial-indicator': P(8, ['sweep'], swing(2, [12, 10], 50)),
  barometer: P(6, ['sweep'], swing(4, [12, 13.5], -40)),
}
