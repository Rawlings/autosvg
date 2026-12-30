// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, pulse, wave } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'watch-winder': 'tools',
  'watch-box': 'tools',
  'watch-crown': 'tools',
  'watch-movement': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'watch-winder': (p) => [
    rect(3, 3, 18, 18, R(3.5, p, 9)),
    round(12, 12, 3, p),
    path('M10.5 9.4V6.5H13.5V9.4M10.5 14.6V17.5H13.5V14.6'),
    path('M7.5 8C5.8 10.5 5.8 13.5 7.5 16M6 15.5L7.5 16L8 14.5'),
    path('M16.5 16C18.2 13.5 18.2 10.5 16.5 8M18 8.5L16.5 8L16 9.5'),
  ],
  'watch-box': (p) => [
    rect(2.5, 10.5, 19, 10, R(2, p, 5)),
    pline(
      [
        [3.61, 10.71],
        [5, 4],
        [19, 4],
        [20.39, 10.71],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M12 10.5L12 20.5'),
    round(7.5, 15.5, 2.5, p),
    round(17, 15.5, 2.5, p),
    path('M7.25 14.25V15.5H8.5M16.75 14.25V15.5H18'),
  ],
  'watch-crown': (p) => [
    round(9, 12, 6.5, p),
    path('M6 6.2V2.5H12V6.2M6 17.8V21.5H12V17.8'),
    path('M9 9V12H11'),
    path('M15.5 12L18 12'),
    rect(18, 8, 3.5, 8, R(1.25, p, 1.75)),
    path('M18 12L21.5 12'),
  ],
  'watch-movement': (p) => [
    round(12, 12, 9.5, p),
    path(
      'M8.34 7.45L8.44 6.45L9.56 6.45L9.66 7.45L10.28 7.71L11.06 7.08L11.86 7.88L11.23 8.66L11.49 9.28L12.49 9.38L12.49 10.5L11.49 10.6L11.23 11.22L11.86 12L11.06 12.8L10.28 12.17L9.66 12.43L9.56 13.43L8.44 13.43L8.34 12.43L7.72 12.17L6.94 12.8L6.14 12L6.77 11.22L6.51 10.6L5.51 10.5L5.51 9.38L6.51 9.28L6.77 8.66L6.14 7.88L6.94 7.08L7.72 7.71Z',
    ),
    round(15, 15, 3, p),
    path('M12 15H18'),
    dot(15.5, 7.5),
    dot(8, 16.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'watch-winder': P(
    5,
    ['spin'],
    on([1, 2], [12, 12], wave(1, { n: 1, r: 30 })),
    on([3, 4], [12, 12], pulse(1, { t: 0.3, w: 0.6, r: 20 })),
  ),
  'watch-box': P(6, ['open'], lift(1, [12, 7.35], 1.2)),
  'watch-crown': P(
    6,
    ['wind'],
    on([4, 5], [19.75, 12], pulse(1, { t: 0, w: 0.6, x: 0.6 })),
    on(2, [9, 12], pulse(1, { t: 0.3, w: 0.7, r: 45 })),
  ),
  'watch-movement': P(
    6,
    ['spin'],
    on(1, [9, 9.94], wave(1, { n: 1, r: 30 })),
    on([2, 3], [15, 15], pulse(1, { t: 0.3, w: 0.7, r: 60 })),
  ),
}
