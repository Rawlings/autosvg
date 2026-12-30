// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, pop, rattle, swing, wave } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  hanukkiah: 'holidays',
  dreidel: 'holidays',
  kippah: 'holidays',
  tallit: 'holidays',
  tefillin: 'holidays',
  mezuzah: 'holidays',
  shofar: 'holidays',
  'torah-scroll': 'holidays',
  'seder-plate': 'holidays',
  matzah: 'holidays',
}

export const recipes: Record<string, Recipe> = {
  hanukkiah: () => [
    path('M3 10L3 16'),
    path('M5.2 10L5.2 16'),
    path('M7.4 10L7.4 16'),
    path('M16.6 10L16.6 16'),
    path('M18.8 10L18.8 16'),
    path('M21 10L21 16'),
    path('M3 16L21 16M12 7.2L12 21M8 21L16 21'),
    path('M12 2.5Q14 5 13.5 6A1.6 1.6 0 0 1 10.5 6Q10 5 12 2.5Z'),
  ],
  dreidel: (p) => [
    path('M12 2.5L12 7'),
    rect(6, 7, 12, 9, R(1, p, 4.5)),
    path('M6.29 15.71L12 21.5L17.71 15.71'),
    path('M10 9.5L13.5 9.5L13.5 14M10 14L13.5 14'),
  ],
  kippah: () => [
    path('M3 16.5C3 11 7 8 12 8S21 11 21 16.5C15 18.5 9 18.5 3 16.5Z'),
    path('M12 8C9 10 8 13 8 17.8'),
    path('M12 8C15 10 16 13 16 17.8'),
    path('M12 8L12 6.5'),
  ],
  tallit: (p) => [
    rect(4, 3, 16, 15, R(1, p, 7.5)),
    path('M7.5 3L7.5 18'),
    path('M16.5 3L16.5 18'),
    path('M5.5 18L5.5 21.5'),
    path('M10 18L10 21.5'),
    path('M14 18L14 21.5'),
    path('M18.5 18L18.5 21.5'),
  ],
  tefillin: (p) => [
    rect(8, 3.5, 10, 8, R(1, p, 4)),
    rect(5.5, 11.5, 15, 4, R(1, p, 2)),
    path('M8 15.5C8 18.5 4 17.5 4 21'),
    path('M18 15.5C18 19.5 14 17.5 15 21'),
    path('M11.5 6C11.5 9.5 14.5 9.5 14.5 6M13 6L13 8.7'),
  ],
  mezuzah: (p) => [
    poly(
      [
        [11.61, 1.88],
        [18.26, 4.05],
        [12.39, 22.12],
        [5.74, 19.95],
      ],
      [3, 3, 3, 3],
      p,
    ),
    path('M10.64 9.47C9.25 13.75 13.05 14.98 14.44 10.7M12.54 10.09L11.5 13.29'),
    dot(12, 5.5),
    dot(12, 18.5),
  ],
  shofar: () => [
    path('M2.5 8.5L5 7.5C6 13 9 15 13 14C16 13 17 9 16.5 5L21.5 4C22 12 19 19 12 19.5C6.5 20 3.5 15 2.5 8.5Z'),
    path('M16.5 5C18 6.5 20 6 21.5 4'),
  ],
  'torah-scroll': (p) => [
    rect(3, 5, 4, 14, R(2, p, 2)),
    rect(17, 5, 4, 14, R(2, p, 2)),
    path('M7 6.5L17 6.5'),
    path('M7 17.5L17 17.5'),
    path('M5 5L5 2.5M19 5L19 2.5M5 19L5 21.5M19 19L19 21.5'),
    path('M10 10L14 10'),
    path('M10 14L14 14'),
  ],
  'seder-plate': (p) => [
    round(12, 12, 9.5, p),
    round(12, 7, 2, p),
    round(16.5, 9.5, 2, p),
    round(16.5, 14.5, 2, p),
    round(12, 17, 2, p),
    round(7.5, 14.5, 2, p),
    round(7.5, 9.5, 2, p),
  ],
  matzah: (p) => [
    rect(3.5, 3.5, 17, 17, R(2, p, 8.5)),
    path('M8 7L8 8.5M8 11.2L8 12.7M8 15.5L8 17'),
    path('M12 7L12 8.5M12 11.2L12 12.7M12 15.5L12 17'),
    path('M16 7L16 8.5M16 11.2L16 12.7M16 15.5L16 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  hanukkiah: P(8, ['flicker'], flicker(7, [12, 7.04])),
  dreidel: P(4, ['rattle'], swing(ALL, [12, 21.5], 12)),
  kippah: P(4, ['bounce'], lift(ALL, [12, 18], 1)),
  tallit: P(
    7,
    ['sway'],
    on([3, 4, 5, 6], [12, 18], wave(1, { n: 2, r: 6 })),
    on([0, 1, 2], [12, 3], wave(1, { n: 2, r: 2, t: 0.2, w: 0.8 })),
  ),
  tefillin: P(
    5,
    ['sway'],
    on(2, [6, 15.5], wave(1, { n: 2, r: 6 })),
    on(3, [16.42, 15.5], wave(1, { n: 2, r: 5, t: 0.2, w: 0.8 })),
  ),
  mezuzah: P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  shofar: P(2, ['shake'], rattle(ALL, [12.03, 11.77], 0.8)),
  'torah-scroll': P(7, ['pop'], pop(ALL, [12, 12], 0.08)),
  'seder-plate': P(7, ['spin'], pop(ALL, [12, 12], 0.08)),
  matzah: P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
}
