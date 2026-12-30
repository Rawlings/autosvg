// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, lift, on, P, type PoseSpec, pop, press, pulse, stagger } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'diffraction-grating': 'science',
  'light-ray': 'science',
  'wave-interference': 'science',
  'standing-wave': 'science',
  'sine-wave': 'science',
  'ripple-tank': 'science',
  'vacuum-bell-jar': 'science',
  'crookes-radiometer': 'science',
  'cloud-chamber': 'science',
  'geiger-counter': 'science',
}

export const recipes: Record<string, Recipe> = {
  'diffraction-grating': (p) => [
    rect(7, 3.5, 4, 17, R(1, p, 2)),
    path('M7 8L11 8'),
    path('M7 12L11 12'),
    path('M7 16L11 16'),
    path('M2.5 12L7 12'),
    path('M14.5 9L21.5 5'),
    path('M14.5 12L21.5 12'),
    path('M14.5 15L21.5 19'),
  ],
  'light-ray': (p) => [
    round(7, 7, 3.5, p),
    path('M12 12L21 21'),
    path('M15.5 21L21 21L21 15.5'),
    path('M12 7L17 7'),
    path('M7 12L7 17'),
  ],
  'wave-interference': (p) => [
    round(8.5, 12, 2.5, p),
    round(15.5, 12, 2.5, p),
    round(8.5, 12, 6, p),
    round(15.5, 12, 6, p),
  ],
  'standing-wave': () => [
    path('M3 5L3 19'),
    path('M21 5L21 19'),
    path('M3 12C5.5 6 9.5 6 12 12S18.5 18 21 12'),
    path('M3 12C5.5 18 9.5 18 12 12S18.5 6 21 12'),
  ],
  'sine-wave': () => [path('M3 4L3 20'), path('M3 12L21 12'), path('M3 12C4.5 5 10.5 5 12 12S19.5 19 21 12')],
  'ripple-tank': (p) => [
    rect(2.5, 9, 19, 12, R(2, p, 6)),
    round(12, 15, 1, p),
    path('M8.5 15C8.5 10.5 15.5 10.5 15.5 15'),
    path('M6 17c-1-10 13-10 12 0'),
    path('M12 3L12 6'),
  ],
  'vacuum-bell-jar': (p) => [
    path('M6 18V10a6 6 0 0 1 12 0v8'),
    round(12, 3, 0.5, p),
    rect(3, 18, 18, 3.5, R(1, p, 1.75)),
    round(12, 13, 2, p),
    path('M12 15L12 18'),
  ],
  'crookes-radiometer': (p) => [
    round(12, 9.5, 7, p),
    path('M12 9.5L12 19'),
    rect(7.5, 7.5, 2.5, 4, R(0.5, p, 1.25)),
    rect(14, 7.5, 2.5, 4, R(0.5, p, 1.25)),
    path('M10 9.5L14 9.5'),
    path('M9.65 16.09L8 21.5L16 21.5L14.35 16.09'),
  ],
  'cloud-chamber': (p) => [
    rect(3, 4, 18, 16, R(2.5, p, 8)),
    path('M6.5 16.5L11 11'),
    path('M11 11l1-4'),
    path('M11 11L17.5 13'),
    path('M14 17.5C16 16.5 17.5 17 18 18'),
    dot(7, 8),
  ],
  'geiger-counter': (p) => [
    rect(3, 9, 12, 12.5, R(2, p, 6)),
    path('M6 15A3.5 3.5 0 0 1 12 15'),
    path('M9 17.5L10.65 13.72'),
    pline(
      [
        [6, 9],
        [6, 6.5],
        [12, 6.5],
        [12, 9],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M15 17L16.5 17C18.5 17 18.5 15 18.5 13L18.5 10'),
    rect(16.5, 3, 4, 7, R(1, p, 2)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'diffraction-grating': P(8, ['flicker'], ...stagger([5, 6, 7], { x: 1, y: 0 })),
  'light-ray': P(5, ['slide'], press([1, 2], [16.5, 16.5], 1.2)),
  'wave-interference': P(4, ['pulse'], pop([0, 2], [8.5, 12], 0.08), pop([1, 3], [15.5, 12], 0.08)),
  'standing-wave': P(
    4,
    ['flicker'],
    on(2, [12, 12], pulse(1, { t: 0, w: 0.7, v: -0.4 })),
    on(3, [12, 12], pulse(1, { t: 0.3, w: 0.7, v: -0.4 })),
  ),
  'sine-wave': P(
    3,
    ['wave'],
    on(2, [12, 12], pulse(1, { t: 0, w: 0.7, v: -0.4 })),
    on(1, [12, 12], pulse(1, { t: 0.4, w: 0.6, x: 1 })),
  ),
  'ripple-tank': P(5, ['bounce'], lift(4, [12, 4.5], 1)),
  'vacuum-bell-jar': P(5, ['lift'], lift([0, 1], [12, 10.25], 1.2)),
  'crookes-radiometer': P(
    6,
    ['spin'],
    on(2, [12, 9.5], pulse(1, { t: 0, w: 0.7, h: -0.5 })),
    on(3, [12, 9.5], pulse(1, { t: 0.3, w: 0.7, h: -0.5 })),
    on(4, [12, 9.5], pulse(1, { h: -0.5 })),
  ),
  'cloud-chamber': P(6, ['flicker'], flicker([1, 2, 3], [11, 11])),
  'geiger-counter': P(6, ['flicker'], flicker(2, [9, 17.5])),
}
