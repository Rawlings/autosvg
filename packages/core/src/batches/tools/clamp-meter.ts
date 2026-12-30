// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'clamp-meter': 'tools',
  'insulation-tester': 'tools',
  'socket-tester': 'tools',
  'cable-tracer': 'tools',
  'fish-tape': 'tools',
  'conduit-bender': 'tools',
  'cable-puller': 'tools',
  'punch-down-tool': 'tools',
  'heat-gun': 'tools',
  'nut-driver': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'clamp-meter': (p) => [
    path('M11 2.5C8.5 2.8 6.5 4.5 6.5 6.5S7.5 9.5 9.5 10.5L9.5 11.5'),
    path('M13 2.5C15.5 2.8 17.5 4.5 17.5 6.5S16.5 9.5 14.5 10.5L14.5 11.5'),
    rect(7, 11.5, 10, 10, R(2.5, p, 5)),
    rect(9.5, 14, 5, 3, R(0.5, p, 1.5)),
  ],
  'insulation-tester': (p) => [
    rect(4, 8, 16, 13.5, R(2.5, p, 6.75)),
    rect(7, 11, 10, 5, R(1, p, 2.5)),
    path('M12 16L14.5 12.5'),
    dot(8.5, 19),
    dot(15.5, 19),
    path('M8.5 8L8.5 6.5C8.5 4 7 3 4.5 3'),
    path('M15.5 8L15.5 6.5C15.5 4 17 3 19.5 3'),
  ],
  'socket-tester': (p) => [
    rect(4.5, 3.5, 15, 13.5, R(3, p, 6.75)),
    round(8.5, 8, 1.5, p),
    round(12, 8, 1.5, p),
    round(15.5, 8, 1.5, p),
    path('M12 17L12 21.5'),
    path('M7.5 17L7.5 20.5'),
    path('M16.5 17L16.5 20.5'),
  ],
  'cable-tracer': (p) => [
    rect(8, 2.5, 8, 11, R(2.5, p, 4)),
    rect(10, 5, 4, 3.5, R(0.5, p, 1.75)),
    path('M9.5 16C11 17.3 13 17.3 14.5 16'),
    path('M2.5 20.5C7 18.5 9 21.5 12 21S17 19 21.5 20.5'),
  ],
  'fish-tape': (p) => [
    round(10.5, 10.5, 7.5, p),
    round(10.5, 10.5, 3, p),
    path('M10.5 18L18.5 18C20.5 18 21.5 18.8 21.5 20S20.5 21.5 19.5 21.5'),
  ],
  'conduit-bender': () => [
    path('M9 2.5L9 10'),
    path('M7 10L11 10C11 13.5 13.5 15.5 18 15.5L18 18C12 18.5 7 15.5 7 10Z'),
    path('M2.5 21L12 21C17 21 20.5 17.5 21 11.5'),
  ],
  'cable-puller': (p) => [
    round(11, 14, 4.5, p),
    path('M11 14L17.88 5.15'),
    path('M16.5 4L19.5 6.5'),
    path('M6.5 14L5 14C3 14 2.5 15.5 2.5 17S3.5 20 5 20S7 19 7 18'),
    path('M15.5 14L19 14C21 14 21.5 15.5 21.5 17S20.5 20 19 20S17 19 17 18'),
  ],
  'punch-down-tool': (p) => [
    rect(8.5, 2.5, 7, 11.5, R(3, p, 3.5)),
    path('M8.5 7L15.5 7'),
    path('M12 14L12 18'),
    pline(
      [
        [9.5, 21.5],
        [9.5, 18],
        [14.5, 18],
        [14.5, 21.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
  ],
  'heat-gun': () => [
    path('M3.5 4L12.5 4L14 5.5L17 5.5L17 10.5L14 10.5L12.5 12L3.5 12Z'),
    path('M6 12L4.5 19C4.3 19.8 4.8 20.5 5.6 20.5L8.4 20.5C9.2 20.5 9.7 20 9.8 19.2L11 12'),
    path('M20 5.5C19 6.5 21 7.5 20 8.5S21 10.5 20 11.5'),
  ],
  'nut-driver': (p) => [
    poly(
      [
        [8.5, 5.5],
        [10.3, 2.5],
        [13.7, 2.5],
        [15.5, 5.5],
        [13.7, 8.5],
        [10.3, 8.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 8.5L12 12.5'),
    rect(9, 12.5, 6, 9, R(2.5, p, 3)),
    path('M12 15.5L12 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'clamp-meter': P(4, ['squeeze'], swing(1, [14.5, 10.5], 14)),
  'insulation-tester': P(7, ['turn'], swing(2, [12, 16], -40)),
  'socket-tester': P(7, ['flicker'], flicker([1, 2, 3], [12, 8])),
  'cable-tracer': P(4, ['flicker'], flicker(2, [12, 16.49])),
  'fish-tape': P(3, ['turn'], swing(1, [10.5, 10.5], 40)),
  'conduit-bender': P(3, ['press'], swing([0, 1], [12, 18], 12)),
  'cable-puller': P(5, ['turn'], swing([1, 2], [11, 14], 20)),
  'punch-down-tool': P(4, ['press'], press(ALL, [12, 21.5], 1)),
  'heat-gun': P(3, ['flicker'], lift(2, [19.71, 8.5], 1)),
  'nut-driver': P(4, ['turn'], swing(ALL, [12, 12], 15)),
}
