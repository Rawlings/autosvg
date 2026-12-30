// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cpr-manikin': 'safety',
  'recovery-position': 'safety',
  'first-aid-sign': 'safety',
  'emergency-phone': 'safety',
  'rescue-throw-bag': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'cpr-manikin': (p) => [
    round(5, 18.5, 2.5, p),
    path('M9.5 16L17.5 16C20 16 21.5 17.5 21.5 21L9.5 21Z'),
    path('M11.5 2.5L11.5 10.5C10 11.5 10 14 11.5 14L17.5 14C19 14 19 11.5 17.5 10.5L17.5 2.5'),
    path('M12.5 11.5L16.5 11.5'),
  ],
  'recovery-position': (p) => [
    round(5, 8.5, 2.5, p),
    path('M8.5 11.5C11.5 10.5 14 10 16 10.5L21.5 15'),
    path('M12.92 10.4L14.5 15.5L9 15.5'),
    path('M8.5 11.5L6 15L2.5 15'),
    path('M2.5 18.5L21.5 18.5'),
  ],
  'first-aid-sign': (p) => [
    rect(3, 3, 18, 18, R(3, p, 9)),
    poly(
      [
        [9.5, 7],
        [14.5, 7],
        [14.5, 9.5],
        [17, 9.5],
        [17, 14.5],
        [14.5, 14.5],
        [14.5, 17],
        [9.5, 17],
        [9.5, 14.5],
        [7, 14.5],
        [7, 9.5],
        [9.5, 9.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'emergency-phone': (p) => [
    rect(4, 2.5, 16, 19, R(3, p, 8)),
    path(
      'M9 9.5C8 9.5 7.5 10 7.5 11C8 15 11 18 15 18.5C16 18.5 16.5 18 16.5 17L16.5 15.5L13.5 14.5L12.5 15.7C11 15 10 14 9.3 12.5L10.5 11.5L9.5 9.5Z',
    ),
    path('M12 5L12 8M10.5 6.5L13.5 6.5'),
  ],
  'rescue-throw-bag': () => [
    path('M8.5 9L15.5 9L17 19C17 20.5 16 21.5 14.5 21.5L9.5 21.5C8 21.5 7 20.5 7 19Z'),
    path('M8 12.5L16 12.5'),
    path('M12 9C12 2 5 2 4.5 6S8 9 8 6S12 1.5 16 3S21 9 19.5 12'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cpr-manikin': P(4, ['press'], press([2, 3], [14.5, 14], 1.2)),
  'recovery-position': P(5, ['lift'], lift(1, [15, 12.65], 0.8)),
  'first-aid-sign': P(2, ['pop'], pop(1, [12, 12], 0.12)),
  'emergency-phone': P(3, ['rattle'], rattle(1, [12, 14], 0.8)),
  'rescue-throw-bag': P(3, ['swing'], swing(ALL, [12.31, 21.5], 8)),
}
