// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'loading-spinner': 'controls',
  'search-field': 'controls',
  'text-field': 'controls',
  'password-field': 'controls',
  tooltip: 'controls',
  'modal-window': 'controls',
  'toast-message': 'controls',
  'notification-bell': 'controls',
  'tab-bar': 'controls',
  'breadcrumb-trail': 'controls',
}

export const recipes: Record<string, Recipe> = {
  'loading-spinner': () => [
    path('M12 2.5L12 6.5M12 17.5L12 21.5M2.5 12L6.5 12M17.5 12L21.5 12'),
    path('M5.3 5.3L8.1 8.1M15.9 15.9L18.7 18.7M5.3 18.7L8.1 15.9M15.9 8.1L18.7 5.3'),
  ],
  'search-field': (p) => [
    rect(2.5, 6, 19, 12, R(3, p, 6)),
    round(8, 11.5, 2.5, p),
    path('M9.8 13.3L11.2 14.7'),
    path('M14.5 12L18 12'),
  ],
  'text-field': (p) => [rect(2.5, 6, 19, 12, R(3, p, 6)), path('M7 9.5L7 14.5'), path('M10.5 12L16 12')],
  'password-field': (p) => [
    rect(2.5, 6, 19, 12, R(3, p, 6)),
    round(7, 12, 1, p),
    round(11, 12, 1, p),
    round(15, 12, 1, p),
    path('M18.5 9.5L18.5 14.5'),
  ],
  tooltip: (p) => [
    poly(
      [
        [3, 3],
        [21, 3],
        [21, 14],
        [15, 14],
        [12, 17.5],
        [9, 14],
        [3, 14],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7 7L17 7'),
    path('M7 10.5L13 10.5'),
    path('M8 21L16 21'),
  ],
  'modal-window': (p) => [
    path(
      'M2 6.5L2 5.5C2 3.8 3.3 2.5 5 2.5L6.5 2.5M17.5 2.5L19 2.5C20.7 2.5 22 3.8 22 5.5L22 6.5M22 17.5L22 18.5C22 20.2 20.7 21.5 19 21.5L17.5 21.5M6.5 21.5L5 21.5C3.3 21.5 2 20.2 2 18.5L2 17.5',
    ),
    rect(5, 5.5, 14, 13, R(2, p, 6.5)),
    path('M13.8 8.3L16.2 10.7M16.2 8.3L13.8 10.7'),
    path('M8 9.5L10.5 9.5'),
    rect(8, 13, 8, 3, R(1.5, p, 1.5)),
  ],
  'toast-message': (p) => [
    rect(2.5, 3.5, 19, 17, R(2.5, p, 8.5)),
    rect(5.5, 12.5, 13, 5, R(1.5, p, 2.5)),
    path('M8.5 15L15.5 15'),
  ],
  'notification-bell': (p) => [
    path('M12.5 4L12 4C8.7 4 6 6.7 6 10L6 15.5L4.5 17L19.5 17L18 15.5L18 12.5'),
    path('M10 20L14 20'),
    round(17.5, 6.5, 3, p),
  ],
  'tab-bar': (p) => [
    rect(2.5, 3.5, 19, 17, R(2.5, p, 8.5)),
    path('M2.5 13.5L21.5 13.5'),
    round(7, 17, 1.5, p),
    round(12, 17, 1.5, p),
    round(17, 17, 1.5, p),
  ],
  'breadcrumb-trail': (p) => [
    path('M1.5 12L4.5 12'),
    pline(
      [
        [6.75, 8.5],
        [9.25, 12],
        [6.75, 15.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M11 12L13.5 12'),
    pline(
      [
        [15.75, 8.5],
        [18.25, 12],
        [15.75, 15.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M20 12L22.5 12'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'loading-spinner': P(2, ['spin'], swing(ALL, [12, 12], 45)),
  'search-field': P(4, ['search'], lift([1, 2], [8.35, 11.85], 1)),
  'text-field': P(3, ['blink'], press(1, [7, 12], 1)),
  'password-field': P(5, ['type'], ...stagger([1, 2, 3], { x: 0, y: -1 })),
  tooltip: P(4, ['pop'], pop([0, 1, 2], [12, 16.7], 0.1)),
  'modal-window': P(5, ['open'], pop([1, 2, 3, 4], [12, 12], 0.1)),
  'toast-message': P(3, ['rise'], lift([1, 2], [12, 15], 1)),
  'notification-bell': P(3, ['ring'], swing([0, 1], [12, 4], 10)),
  'tab-bar': P(5, ['select'], lift(3, [12, 17], 1)),
  'breadcrumb-trail': P(5, ['trail'], ...stagger([0, 2, 4], { x: 1, y: 0 })),
}
