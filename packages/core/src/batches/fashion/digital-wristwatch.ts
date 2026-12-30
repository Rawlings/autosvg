// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pulse, swing, wave } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'digital-wristwatch': 'fashion',
  'square-watch': 'fashion',
  'pendant-watch': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'digital-wristwatch': (p) => [
    rect(5, 6.5, 14, 11, R(3, p, 5.5)),
    path('M8.5 6.5L9.5 2.5H14.5L15.5 6.5M8.5 17.5L9.5 21.5H14.5L15.5 17.5'),
    rect(7.5, 10, 2.5, 4.5, R(0.75, p, 1.25)),
    rect(14, 10, 2.5, 4.5, R(0.75, p, 1.25)),
    dot(12, 11),
    dot(12, 13.5),
  ],
  'square-watch': (p) => [
    rect(5, 5.5, 13, 13, R(2, p, 6.5)),
    rect(8, 8.5, 7.5, 7.5, R(0.75, p, 3.75)),
    path('M8.5 5.5V2.5H14.5V5.5M8.5 18.5V21.5H14.5V18.5'),
    rect(18, 10.5, 2, 3, R(0.5, p, 1)),
    path('M11.5 10V12H13.5'),
  ],
  'pendant-watch': (p) => [
    path('M5 2.5C5.5 6.5 8.5 9.25 12 9.25S18.5 6.5 19 2.5'),
    round(12, 10.5, 1.5, p),
    round(12, 16.5, 5, p),
    path('M12 14V16.5L14 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'digital-wristwatch': P(
    6,
    ['blink'],
    on([4, 5], [12, 12.25], pulse(1, { t: 0, w: 0.5, s: 0.5 })),
    on([2, 3], [12, 12.25], pulse(1, { t: 0.4, w: 0.6, y: -0.8 })),
  ),
  'square-watch': P(
    5,
    ['tick'],
    on(4, [11.5, 12], wave(1, { n: 2, r: 15 })),
    on(3, [19, 12], pulse(1, { t: 0.2, w: 0.6, x: 0.8 })),
  ),
  'pendant-watch': P(4, ['swing'], swing(ALL, [12, 2.5], 8)),
}
