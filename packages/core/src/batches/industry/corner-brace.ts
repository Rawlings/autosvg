// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, ramp, rattle, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'corner-brace': 'industry',
  'joist-hanger': 'industry',
  'mending-plate': 'industry',
  'door-closer': 'industry',
  'barrel-bolt': 'industry',
  'hasp-and-staple': 'industry',
  'door-stop': 'industry',
  'door-knocker': 'industry',
  'drawer-knob': 'industry',
  'cabinet-handle': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'corner-brace': () => [
    path('M4 3L9.5 3L9.5 14.5L21 14.5L21 20L4 20Z'),
    path('M9.5 14.5L4 20'),
    dot(7, 7),
    dot(16.5, 17),
  ],
  'joist-hanger': (p) => [
    pline(
      [
        [2.5, 4],
        [7, 4],
        [7, 19.5],
        [17, 19.5],
        [17, 4],
        [21.5, 4],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    rect(9.5, 6, 5, 13.5, R(0.5, p, 2.5)),
    dot(5, 7),
    dot(19, 7),
  ],
  'mending-plate': (p) => [rect(2.5, 8, 19, 8, R(2, p, 4)), dot(6, 12), dot(10, 12), dot(14, 12), dot(18, 12)],
  'door-closer': (p) => [
    rect(4, 2.5, 16, 19, R(1, p, 8)),
    rect(6.5, 8, 8.5, 3.5, R(1, p, 1.75)),
    pline(
      [
        [11, 8],
        [17.5, 6.5],
        [14, 2.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    dot(16.5, 15),
  ],
  'barrel-bolt': (p) => [
    rect(2.5, 11, 11.5, 8, R(1.5, p, 4)),
    path('M14 15L18.5 15'),
    path('M8 11L8 9'),
    round(8, 7, 2, p),
    rect(18.5, 11, 3, 8, R(1, p, 1.5)),
    dot(5.5, 15),
    dot(11, 15),
  ],
  'hasp-and-staple': (p) => [
    rect(2.5, 7, 9, 10, R(1.5, p, 4.5)),
    path('M11.5 8.5L19.5 8.5A2 2 0 0 1 21.5 10.5L21.5 13.5A2 2 0 0 1 19.5 15.5L11.5 15.5Z'),
    rect(15.5, 10.5, 3, 3, R(1, p, 1.5)),
    dot(5.5, 10),
    dot(5.5, 14),
  ],
  'door-stop': (p) => [
    pline(
      [
        [3, 2.5],
        [3, 17],
        [13, 17],
        [13, 2.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    poly(
      [
        [7, 21.5],
        [21, 14],
        [21, 21.5],
      ],
      [1, 1, 1],
      p,
    ),
    dot(10, 10),
  ],
  'door-knocker': (p) => [
    round(12, 6.5, 4, p),
    round(12, 6.5, 1, p),
    path('M8.5 8.5C6 10 5 12 5 14.5A7 7 0 0 0 19 14.5C19 12 18 10 15.5 8.5'),
    path('M10.21 10.08C9 11.5 8 13 8 14.5A4 4 0 0 0 16 14.5C16 13 15 11.5 13.79 10.08'),
  ],
  'drawer-knob': (p) => [
    path('M3.5 3L3.5 21'),
    rect(3.5, 9.5, 6.5, 5, R(0.5, p, 2.5)),
    path('M14 5.5C18.5 5.5 21 8.5 21 12S18.5 18.5 14 18.5C10 18.5 8 5.5 14 5.5Z'),
  ],
  'cabinet-handle': (p) => [
    path('M4 14L4 10A3 3 0 0 1 7 7L17 7A3 3 0 0 1 20 10L20 14L16.5 14L16.5 10.5L7.5 10.5L7.5 14Z'),
    rect(3, 14, 5.5, 3, R(1, p, 1.5)),
    rect(15.5, 14, 5.5, 3, R(1, p, 1.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'corner-brace': P(4, ['bounce'], rattle(ALL, [12.5, 11.5], 0.8)),
  'joist-hanger': P(4, ['bounce'], rattle(ALL, [12, 4], 0.8)),
  'mending-plate': P(5, ['bounce'], rattle(ALL, [12, 12], 0.8)),
  'door-closer': P(4, ['swing'], swing(2, [11, 8], -5)),
  'barrel-bolt': withStates(
    P(
      7,
      ['press', 'open'],
      press([1, 2, 3], [12.25, 10], -1.5),
      on([2, 3], ramp(2, { x: -2, y: 0 })),
      on(1, ramp(2, { a: -1 })),
    ),
    ['open'],
  ),
  'hasp-and-staple': P(5, ['flap'], press(1, [16.5, 12], 1)),
  'door-stop': P(3, ['bounce'], press(1, [15.49, 18.09], 0.8)),
  'door-knocker': P(4, ['knock'], swing([2, 3], [12, 9], 8)),
  'drawer-knob': P(3, ['pull'], lift([1, 2], [12.25, 12], 1)),
  'cabinet-handle': P(3, ['pull'], lift(ALL, [12, 12], 1)),
}
