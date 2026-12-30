// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, pulse, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'maintenance-clipboard': 'office',
  'work-order-ticket': 'office',
  'paper-towel-dispenser': 'office',
  'air-freshener': 'office',
  'sanitizer-stand': 'office',
  'wall-thermostat-dial': 'office',
  'window-squeegee-cart': 'office',
}

export const recipes: Record<string, Recipe> = {
  'maintenance-clipboard': (p) => [
    pline(
      [
        [9, 4.5],
        [5, 4.5],
        [5, 21.5],
        [19, 21.5],
        [19, 4.5],
        [15, 4.5],
      ],
      [0, 2.5, 2.5, 2.5, 2.5, 0],
      p,
    ),
    rect(9, 2.5, 6, 4, R(1.5, p, 2)),
    path(
      'M13.8 9.7A3 3 0 0 0 10 13.5L7.8 15.7A1.4 1.4 0 0 0 9.8 17.7L12 15.5A3 3 0 0 0 15.8 11.7L13.9 13.6L11.9 13.5L11.8 11.5Z',
    ),
  ],
  'work-order-ticket': () => [
    path('M5 3L19 3L19 9C15.7 9 15.7 14 19 14L19 21L5 21L5 14C8.3 14 8.3 9 5 9Z'),
    path('M9 7L15 7'),
    path('M9.5 11.5L14.5 11.5'),
    path('M9 17L12 17'),
  ],
  'paper-towel-dispenser': (p) => [
    rect(4, 2.5, 16, 11.5, R(2.5, p, 5.75)),
    path('M10 6L14 6'),
    pline(
      [
        [8, 14],
        [8, 21.5],
        [16, 21.5],
        [16, 14],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M8 10.5L16 10.5'),
  ],
  'air-freshener': (p) => [
    rect(4, 9.5, 9, 12, R(2, p, 4.5)),
    pline(
      [
        [6, 9.5],
        [6, 6.5],
        [11, 6.5],
        [11, 9.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M8.5 6.5L8.5 4L10.5 4'),
    round(8.5, 15.5, 2, p),
    path('M13 4C14.5 2.5 15.5 5.5 17 4S19.5 2.5 20.5 4'),
    path('M14 8.5C15.5 7 16.5 10 18 8.5S19.8 7.5 20.5 8'),
  ],
  'sanitizer-stand': (p) => [
    rect(7, 2.5, 10, 10, R(2.5, p, 5)),
    path('M12 5C13.2 6.5 14 7.5 14 8.4A2 2 0 0 1 10 8.4C10 7.5 10.8 6.5 12 5Z'),
    path('M12 12.5L12 21'),
    path('M6.5 21L17.5 21'),
    path('M9 16L15 16'),
  ],
  'wall-thermostat-dial': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 4.5, p),
    path('M12 12L15.18 8.82'),
    path('M12 4.5L12 6M4.5 12L6 12M18 12L19.5 12M6.7 6.7L7.7 7.7M16.3 7.7L17.3 6.7'),
  ],
  'window-squeegee-cart': (p) => [
    poly(
      [
        [3.5, 12.5],
        [15.5, 12.5],
        [14, 18],
        [5, 18],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9.5 12.5L16.12 4.11'),
    path('M13.5 2.5L20 6.5'),
    round(6.5, 20, 1.5, p),
    round(12.5, 20, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'maintenance-clipboard': P(3, ['fix'], swing(2, [12, 13.5], 12)),
  'work-order-ticket': P(4, ['stamp'], press(ALL, [12, 21], 1)),
  'paper-towel-dispenser': P(4, ['pull'], lift(2, [12, 17.75], 1)),
  'air-freshener': P(
    6,
    ['spray'],
    on([4, 5], [13, 5.9], pulse(1, { x: 0.9, s: 0.06 })),
    press([1, 2], [8.5, 9.5], 0.8),
  ),
  'sanitizer-stand': P(5, ['pump'], press([0, 1], [12, 7.5], 1)),
  'wall-thermostat-dial': P(4, ['dial'], swing(2, [12, 12], 70)),
  'window-squeegee-cart': P(5, ['wipe'], swing([1, 2], [9.5, 12.5], 8)),
}
