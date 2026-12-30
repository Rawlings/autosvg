// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, pulse } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ultrawide-monitor': 'computing',
  'curved-monitor': 'computing',
  'dual-monitors': 'computing',
  'all-in-one-computer': 'computing',
  'mini-pc': 'computing',
}

export const recipes: Record<string, Recipe> = {
  'ultrawide-monitor': (p) => [
    rect(2.5, 6, 19, 9, R(1.5, p, 4.5)),
    path('M12 15L12 18.5'),
    path('M7.5 18.5L16.5 18.5'),
  ],
  'curved-monitor': () => [
    path('M2.5 4.5Q12 8 21.5 4.5L21.5 16.5Q12 13.5 2.5 16.5Z'),
    path('M12 15L12 19.5'),
    path('M7.5 19.5L16.5 19.5'),
  ],
  'dual-monitors': (p) => [
    rect(2.5, 7, 8, 7.5, R(1.5, p, 3.75)),
    rect(13, 7, 8, 7.5, R(1.5, p, 3.75)),
    path('M6.5 14.5L6.5 17.5M17 14.5L17 17.5'),
    path('M4 17.5L9 17.5M14.5 17.5L19.5 17.5'),
  ],
  'all-in-one-computer': (p) => [
    rect(3, 3.5, 18, 13.5, R(2, p, 6.75)),
    path('M3 13.5L21 13.5'),
    path('M10 17L9.25 20.5M14 17L14.75 20.5'),
    path('M7 20.5L17 20.5'),
  ],
  'mini-pc': (p) => [
    rect(3.5, 6.5, 17, 9, R(2.5, p, 4.5)),
    rect(6.5, 9.5, 2, 3, R(0.5, p, 1)),
    rect(10.5, 9.5, 2, 3, R(0.5, p, 1)),
    round(16.5, 11, 1.5, p),
    path('M7 15.5L7 17.5M17 15.5L17 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ultrawide-monitor': P(
    3,
    ['widen'],
    on(0, [12, 10.5], pulse(1, { t: 0, w: 0.7, s: 0.05 })),
    on(2, [12, 18.5], pulse(1, { t: 0.3, w: 0.7, s: 0.12 })),
  ),
  'curved-monitor': P(
    3,
    ['flex'],
    on(0, [12, 10.5], pulse(1, { t: 0, w: 0.7, s: 0.06 })),
    on(2, [12, 19.5], pulse(1, { t: 0.3, w: 0.7, s: 0.12 })),
  ),
  'dual-monitors': P(4, ['sync'], lift(0, [6.5, 10.75], 1), on(1, [17, 10.75], pulse(1, { t: 0.4, w: 0.6, y: -1 }))),
  'all-in-one-computer': P(4, ['boot'], pop(ALL, [12, 20.5], 0.08)),
  'mini-pc': P(5, ['power'], pop(3, [16.5, 11], 0.25)),
}
