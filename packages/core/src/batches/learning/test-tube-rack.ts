// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'test-tube-rack': 'learning',
  molecule: 'learning',
  'dropper-bottle': 'learning',
  'tuning-fork': 'learning',
  pendulum: 'learning',
  fossil: 'learning',
}

export const recipes: Record<string, Recipe> = {
  'test-tube-rack': (p) => [
    rect(5, 3, 4, 14, R(2, p, 2)),
    rect(15, 3, 4, 14, R(2, p, 2)),
    path('M3 11L21 11'),
    path('M3 21L21 21'),
    path('M3 11L3 21'),
    path('M21 11L21 21'),
  ],
  molecule: (p) => [
    round(12, 11.5, 3, p),
    round(5, 5.5, 2, p),
    round(19.5, 7.5, 2, p),
    round(9, 19, 2, p),
    path('M6.5 6.8L9.7 9.6'),
    path('M14.9 10.5L17.73 8.43'),
    path('M11 14.3L9.7 17.1'),
  ],
  'dropper-bottle': (p) => [
    rect(7, 11, 10, 10.5, R(2.5, p, 5)),
    rect(9, 8, 6, 3, R(0.5, p, 1.5)),
    path('M10.5 8L10.5 5A1.5 2.5 0 0 1 13.5 5L13.5 8'),
    path('M10 15L14 15'),
  ],
  'tuning-fork': () => [
    path('M8.5 3L8.5 10.5C8.5 12.4 10.1 14 12 14S15.5 12.4 15.5 10.5L15.5 3'),
    path('M12 14L12 21'),
    path('M5.5 5C4.5 7 4.5 9 5.5 11'),
    path('M18.5 5C19.5 7 19.5 9 18.5 11'),
  ],
  pendulum: (p) => [
    path('M4 3L20 3'),
    path('M12 3L16.55 15.15'),
    round(17.5, 18, 3, p),
    path('M5 17C6 19 7.5 20 9.5 20.5'),
  ],
  fossil: () => [
    path(
      'M16.03 10.80L21.00 10.80C21.00 15.72 16.27 19.74 10.50 19.74C6.31 19.74 2.88 15.72 2.88 10.80C2.88 7.23 6.31 4.31 10.50 4.31C13.54 4.31 16.03 7.23 16.03 10.80C16.03 13.39 13.54 15.51 10.50 15.51C8.30 15.51 6.49 13.39 6.49 10.80C6.49 8.92 8.30 7.39 10.50 7.39C12.10 7.39 13.41 8.92 13.41 10.80',
    ),
    path(
      'M13.75 14.67Q14.67 16.86 16.61 18.06M9.31 15.23Q8.1 17.04 8.21 19.32M6.6 12.22Q4.6 12.2 3.23 13.46M7.42 8.64Q6.43 7.09 4.64 6.7M10.38 7.38Q11.03 5.81 10.27 4.29M12.92 8.84Q14.45 8.5 15.1 7.07',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'test-tube-rack': P(6, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  molecule: P(7, ['rattle'], rattle(ALL, [12.25, 12.25], 0.8)),
  'dropper-bottle': P(4, ['press'], press(2, [12, 8], 1)),
  'tuning-fork': P(4, ['rattle'], rattle([0, 1], [12, 21], 0.8)),
  pendulum: P(4, ['swing'], swing([1, 2], [12, 3], 15)),
  fossil: P(2, ['pop'], pop(ALL, [11.94, 12.02], 0.08)),
}
