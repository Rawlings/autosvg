// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fire-pole': 'safety',
  'fire-bucket': 'safety',
  'hose-nozzle': 'safety',
  'halligan-bar': 'safety',
  'rescue-saw': 'safety',
  'hydraulic-spreader': 'safety',
  'air-tank-harness': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'fire-pole': (p) => [
    path('M12 3L12 21.5'),
    path('M6 3h12'),
    path('M4 21.5L20 21.5'),
    round(8, 7.5, 2, p),
    path('M12 9L9.5 10.5L10 15L8 18M12 12.5L10 15M10 15L12 17'),
  ],
  'fire-bucket': (p) => [
    poly(
      [
        [4.5, 8],
        [19.5, 8],
        [17.5, 21.5],
        [6.5, 21.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M4.5 8C4.5 1 19.5 1 19.5 8'),
    path(
      'M12 11.5C12.5 13.5 15 14.3 15 16.5C15 18.2 13.7 19.3 12 19.3S9 18.2 9 16.5C9 15.3 9.8 14.5 10.5 14C10.7 15 11.2 15.3 11.5 15.3C11.2 13.8 11.3 12.5 12 11.5Z',
    ),
  ],
  'hose-nozzle': (p) => [
    rect(2.5, 9, 5, 7, R(1, p, 2.5)),
    poly(
      [
        [7.5, 10],
        [15.5, 11],
        [15.5, 14],
        [7.5, 15],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [10.5, 10.4],
        [10.5, 6.5],
        [15, 6.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M18 10L21 8'),
    path('M18.5 12.5L21.5 12.5'),
    path('M18 15L21 17'),
  ],
  'halligan-bar': () => [
    path('M11 3.5L11 16.5'),
    path('M11 3.5L5.5 4.5L5.5 8.5L11 6.5'),
    path('M11 3.5C14.5 3.5 17 5 18.5 8C16.5 6.5 14 6 11 6.5'),
    path('M8.5 21C8.5 18.5 9.5 17 11 16.5C12.5 17 13.5 18.5 13.5 21'),
  ],
  'rescue-saw': (p) => [
    round(15.5, 13, 6, p),
    round(15.5, 13, 1.5, p),
    poly(
      [
        [2.5, 9],
        [9.5, 9],
        [12, 13],
        [9.5, 17],
        [2.5, 17],
      ],
      [2, 2, 2, 2, 2],
      p,
    ),
    pline(
      [
        [4, 9],
        [4.5, 5.5],
        [9.5, 5.5],
        [9.65, 9.44],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M9.5 13L14 13'),
  ],
  'hydraulic-spreader': (p) => [
    rect(8.5, 14, 7, 7.5, R(1.5, p, 3.5)),
    path('M9.17 14.25C6 11.5 4.5 7 6.5 2.5C7.5 6.5 9 8.5 11.33 10.16'),
    path('M14.83 14.25C18 11.5 19.5 7 17.5 2.5C16.5 6.5 15 8.5 12.67 10.16'),
    round(12, 11.5, 1.5, p),
  ],
  'air-tank-harness': (p) => [
    rect(7.5, 6, 9, 15.5, R(4, p, 4.5)),
    path('M12 6L12 3'),
    path('M10 3L14 3'),
    path('M7.5 10C3.5 10 3 13.5 4 17L7.62 18.47M16.5 10C20.5 10 21 13.5 20 17L16.38 18.47'),
    path('M7.5 14L16.5 14'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'fire-pole': P(5, ['lift'], lift([3, 4], [9, 11.75], 1.2)),
  'fire-bucket': P(3, ['swing'], swing(ALL, [12, 2.75], 6)),
  'hose-nozzle': P(6, ['press'], ...stagger([3, 4, 5], { x: 1, y: 0 })),
  'halligan-bar': P(4, ['swing'], swing(ALL, [12, 12.25], 8)),
  'rescue-saw': P(5, ['swing'], swing(1, [15.5, 13], 90)),
  'hydraulic-spreader': P(4, ['swing'], swing(1, [12, 11.5], 6), swing(2, [12, 11.5], -6)),
  'air-tank-harness': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
}
