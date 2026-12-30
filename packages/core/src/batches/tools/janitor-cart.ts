// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pulse, rattle, stagger, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'janitor-cart': 'tools',
  'dust-mop': 'tools',
  'floor-buffer': 'tools',
  'leaf-blower': 'tools',
  'litter-picker': 'tools',
  'window-wiper-pole': 'tools',
  'duct-brush': 'tools',
  'chimney-brush': 'tools',
  'pest-spray': 'tools',
  'fly-swatter': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'janitor-cart': (p) => [
    pline(
      [
        [3, 7],
        [5, 7],
        [5, 17.5],
        [21.5, 17.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M5 12L14.35 12'),
    poly(
      [
        [14, 9],
        [21, 9],
        [20, 17.5],
        [15, 17.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M8.5 3L8.5 12'),
    rect(7, 14, 5, 3.5, R(1, p, 1.75)),
    round(7.5, 20, 1.5, p),
    round(18, 20, 1.5, p),
  ],
  'dust-mop': () => [
    path('M18 3L12 14.5'),
    path(
      'M3 19C2 16.5 4 14.5 6 14.5L18 14.5C20 14.5 22 16.5 21 19C20.3 20.8 18.5 21 17.5 19.5C16.5 21.2 14.5 21.2 13.7 19.5C12.9 21.2 11.1 21.2 10.3 19.5C9.5 21.2 7.5 21.2 6.5 19.5C5.5 21 3.7 20.8 3 19Z',
    ),
  ],
  'floor-buffer': (p) => [
    path('M3.5 4.5L9.5 2.5'),
    path('M6.5 3.5L12 13'),
    rect(9.5, 13, 8, 4.5, R(2, p, 2.25)),
    rect(3.5, 17.5, 17, 4, R(2, p, 2)),
  ],
  'leaf-blower': (p) => [
    round(16.5, 10.5, 5, p),
    poly(
      [
        [11.8, 9],
        [3, 13],
        [4.5, 16.5],
        [13, 13.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M13.59 6.43C13.5 1.5 21 2 20.28 7.23'),
    round(16.5, 10.5, 2, p),
    path('M9 21.5C9 18.5 11.5 17 15 17.5C15 20.5 12.5 22 9 21.5Z'),
    path('M4 19L2.5 20'),
  ],
  'litter-picker': () => [
    path('M8.5 15.5L17.5 6.5'),
    path('M16.5 5.5L19 3C20.5 1.5 22.5 3.5 21 5L18.5 7.5Z'),
    path('M18.5 7.5L20.5 11.5'),
    path('M8.5 15.5C5 14 2.5 15.5 2.5 19'),
    path('M8.5 15.5C10 19 8.5 21.5 5 21.5'),
  ],
  'window-wiper-pole': (p) => [
    rect(3, 2.5, 18, 3, R(1, p, 1.5)),
    pline(
      [
        [7, 5.5],
        [12, 9],
        [17, 5.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M12 8.78L12 14'),
    rect(10.5, 14, 3, 7.5, R(1.5, p, 1.5)),
  ],
  'duct-brush': (p) => [
    rect(2.5, 2.5, 17, 17, R(3, p, 8.5)),
    round(11, 11, 2, p),
    path('M11 9L11 5.5M11 13L11 16.5M9 11L5.5 11M13 11L16.5 11M9.6 9.6L7.1 7.1M12.4 9.6L14.9 7.1M9.6 12.4L7.1 14.9'),
    path('M12.4 12.4C15.4 15.4 16 21.4 21.5 21.5'),
  ],
  'chimney-brush': (p) => [
    round(12, 9, 2.5, p),
    path(
      'M12 6.5L12 2.5M12 11.5L12 15.5M9.5 9L5.5 9M14.5 9L18.5 9M10.2 7.2L7.4 4.4M13.8 7.2L16.6 4.4M10.2 10.8L7.4 13.6M13.8 10.8L16.6 13.6',
    ),
    path('M12 15.5L12 18'),
    rect(10.5, 18, 3, 3.5, R(1.5, p, 1.5)),
  ],
  'pest-spray': (p) => [
    rect(2.5, 9, 8.5, 12, R(2, p, 4.25)),
    pline(
      [
        [4.5, 9],
        [4.5, 5.5],
        [9, 5.5],
        [9, 9],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M9 7L11 7'),
    dot(13.5, 6),
    dot(16.5, 4),
    dot(16.5, 8),
    round(17.5, 15.5, 2.5, p),
    path('M17.5 13L17.5 11M15.3 14.3L13.5 13M19.7 14.3L21.5 13M15.3 16.7L13.5 18.5M19.7 16.7L21.5 18.5'),
  ],
  'fly-swatter': (p) => [
    poly(
      [
        [2.04, 9.11],
        [9.11, 2.04],
        [16.89, 9.82],
        [9.82, 16.89],
      ],
      [3, 3, 3, 3],
      p,
    ),
    path('M6.14 8.55L10.38 12.79M8.55 6.14L12.79 10.38M6.28 10.53L10.53 6.28M8.4 12.65L12.65 8.4'),
    path('M13.35 13.35L20.78 20.78'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'janitor-cart': P(7, ['rattle'], rattle(ALL, [12.25, 21.5], 0.8)),
  'dust-mop': P(2, ['swing'], swing(ALL, [18, 3], 8)),
  'floor-buffer': P(4, ['rattle'], rattle([2, 3], [12, 21.5], 1)),
  'leaf-blower': P(6, ['rattle'], rattle([0, 1, 2, 3], [12.4, 9.63], 0.8), lift([4, 5], [8.75, 19.5], 1.2)),
  'litter-picker': P(
    5,
    ['press'],
    on(3, [8.5, 15.5], pulse(1, { r: -12 })),
    on(4, [8.5, 15.5], pulse(1, { r: 12 })),
    on(2, [19, 8], pulse(1, { t: 0.3, w: 0.7, r: 12 })),
  ),
  'window-wiper-pole': P(4, ['lift'], lift(ALL, [12, 21.5], 1)),
  'duct-brush': P(
    4,
    ['spin'],
    on([1, 2], [11, 11], wave(1, { n: 2, r: 20 })),
    on(3, [12.4, 12.4], pulse(1, { t: 0.3, w: 0.7, r: 6 })),
  ),
  'chimney-brush': P(
    4,
    ['spin'],
    on([0, 1], [12, 9], wave(1, { n: 2, r: 18 })),
    on([2, 3], [12, 21.5], pulse(1, { t: 0.3, w: 0.7, y: -0.8 })),
  ),
  'pest-spray': P(
    8,
    ['pop'],
    ...stagger([3, 4, 5], { x: 1, y: 0 }),
    on([6, 7], [17.5, 15.5], wave(1, { n: 3, x: 0.8 })),
  ),
  'fly-swatter': P(3, ['swing'], swing(ALL, [20.5, 20.5], 14)),
}
