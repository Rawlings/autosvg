// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, lift, on, P, type PoseSpec, pop, press, pulse, swing, wave } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ring-lamp': 'photo',
  'capture-card': 'photo',
  'camera-gimbal': 'photo',
  'camera-lens': 'photo',
  'camera-flash': 'photo',
  'softbox-light': 'photo',
  'light-reflector': 'photo',
  'lens-cap': 'photo',
  'photo-enlarger': 'photo',
  'polaroid-camera': 'photo',
}

export const recipes: Record<string, Recipe> = {
  'ring-lamp': (p) => [
    round(12, 9, 6.5, p),
    round(12, 9, 3.5, p),
    path('M12 15.5L12 19.5'),
    path('M8 21.5L12 19.5L16 21.5'),
  ],
  'capture-card': (p) => [
    path('M3 3L3 21'),
    rect(3, 5.5, 18, 11, R(1.5, p, 5.5)),
    pline(
      [
        [9, 16.5],
        [9, 19.5],
        [17, 19.5],
        [17, 16.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    poly(
      [
        [10, 8.5],
        [10, 13.5],
        [14.5, 11],
      ],
      [0.75, 0.75, 0.75],
      p,
    ),
  ],
  'camera-gimbal': (p) => [
    rect(8, 3, 13, 9, R(2, p, 4.5)),
    round(15.5, 7.5, 2.5, p),
    pline(
      [
        [8, 7.5],
        [4, 7.5],
        [4, 14.5],
        [12, 14.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    rect(10, 14.5, 4.5, 7, R(1.5, p, 2.25)),
  ],
  'camera-lens': (p) => [
    rect(2.5, 8, 3, 8, R(1, p, 1.5)),
    rect(5.5, 6, 10, 12, R(1, p, 5)),
    rect(15.5, 4.5, 6, 15, R(1.5, p, 3)),
    path('M9 6L9 18'),
    path('M12 6L12 18'),
  ],
  'camera-flash': (p) => [
    rect(5.5, 2.5, 13, 9, R(2, p, 4.5)),
    path('M12.8 4.5L10.8 7L13.3 7L11.3 9.5'),
    rect(8.5, 11.5, 7, 7, R(1, p, 3.5)),
    path('M10.5 18.5L10.5 21M13.5 18.5L13.5 21'),
    path('M7 21L17 21'),
  ],
  'softbox-light': (p) => [
    rect(3, 2.5, 18, 14, R(2, p, 7)),
    rect(7.5, 6.5, 9, 6, R(1, p, 3)),
    path('M3.6 3.1L7.8 6.8M20.4 3.1L16.2 6.8M3.6 15.9L7.8 12.2M20.4 15.9L16.2 12.2'),
    path('M12 16.5L12 21.5'),
    path('M8 21.5L16 21.5'),
  ],
  'light-reflector': () => [
    path('M3 12C3 7 5 3 7.5 3S12 7 12 12S10 21 7.5 21S3 17 3 12Z'),
    path('M21 5L12 12L21 19'),
    path('M21 15L21 19L17 19'),
  ],
  'lens-cap': (p) => [
    round(12, 12, 9, p),
    pline(
      [
        [3.5, 9],
        [7, 9],
        [7, 15],
        [3.5, 15],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [20.5, 9],
        [17, 9],
        [17, 15],
        [20.5, 15],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M10 12L14 12'),
  ],
  'photo-enlarger': (p) => [
    rect(2.5, 19, 19, 2.5, R(1, p, 1.25)),
    path('M19 19L19 2.5'),
    rect(6, 4, 9, 5.5, R(2, p, 2.75)),
    path('M15 6.75L19 6.75'),
    path('M8.5 9.5L9 12.5L12 12.5L12.5 9.5'),
    path('M9 12.5L6.5 19M12 12.5L14.5 19'),
  ],
  'polaroid-camera': (p) => [
    rect(3, 3, 18, 14, R(3, p, 7)),
    round(11, 10, 4, p),
    rect(16, 6, 2, 2, R(0.5, p, 1)),
    pline(
      [
        [6.5, 17],
        [6.5, 21.5],
        [17.5, 21.5],
        [17.5, 17],
      ],
      [0, 0.75, 0.75, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ring-lamp': P(4, ['light'], pop(0, [12, 9], 0.1), on(1, [12, 9], pulse(1, { t: 0.3, w: 0.6, s: 0.12 }))),
  'capture-card': P(4, ['record'], pop(3, [11.86, 11], 0.25)),
  'camera-gimbal': P(
    4,
    ['stabilize'],
    on([0, 1], [14.5, 7.5], wave(1, { n: 2, r: 8 })),
    on(2, [12, 14.5], pulse(1, { t: 0.3, w: 0.6, r: -3 })),
  ),
  'camera-lens': P(
    5,
    ['focus'],
    on([3, 4], [10.5, 12], wave(1, { n: 2, x: 0.8 })),
    on(2, [18.5, 12], pulse(1, { t: 0.3, w: 0.6, x: -1 })),
  ),
  'camera-flash': P(5, ['flash'], flicker(1, [12.05, 7]), pop(0, [12, 7], 0.08)),
  'softbox-light': P(5, ['light'], flicker(1, [12, 9.5]), pop(0, [12, 9.5], 0.06)),
  'light-reflector': P(3, ['bounce'], on([1, 2], [16.5, 12], wave(1, { n: 2, x: 1 })), swing(0, [7.5, 21], 6)),
  'lens-cap': P(4, ['snap'], press(1, [5.25, 12], -1), on(2, [18.75, 12], pulse(1, { t: 0, w: 0.7, x: -1 }))),
  'photo-enlarger': P(6, ['expose'], flicker(5, [10.5, 15.75]), pop(2, [10.5, 6.75], 0.1)),
  'polaroid-camera': P(4, ['eject'], lift(3, [12, 17], -1)),
}
