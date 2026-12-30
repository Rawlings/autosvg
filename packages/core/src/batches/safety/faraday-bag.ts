// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'faraday-bag': 'safety',
  'biometric-door': 'safety',
  'panic-button': 'safety',
  'keypad-lock': 'safety',
  'chain-lock': 'safety',
  'door-viewer': 'safety',
  'alarm-siren': 'safety',
  'glass-break-sensor': 'safety',
  'barbed-wire': 'safety',
  'dome-camera': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'faraday-bag': (p) => [
    path('M5 7h14v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z'),
    poly(
      [
        [6.5, 3],
        [17.5, 3],
        [19, 7],
        [5, 7],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path('M8.5 13Q12 10 15.5 13'),
    path('M10.5 16Q12 14.8 13.5 16'),
    path('M8.5 10.5L15.5 18'),
  ],
  'biometric-door': (p) => [
    rect(3, 3, 9, 18, R(1.5, p, 4.5)),
    dot(8.5, 12.5),
    rect(14.5, 6.5, 7, 11, R(2, p, 3.5)),
    path('M17 14.5L17 11C17 9.5 19 9.5 19 11L19 14.5'),
  ],
  'panic-button': (p) => [rect(3, 3, 18, 18, R(4, p, 9)), round(12, 12, 6, p), path('M12 9L12 12.5'), dot(12, 15)],
  'keypad-lock': (p) => [
    rect(4.5, 9.5, 15, 12, R(3, p, 6)),
    path('M8 9.5L8 7A4 4 0 0 1 16 7L16 9.5'),
    dot(8.5, 13.5),
    dot(12, 13.5),
    dot(15.5, 13.5),
    dot(8.5, 17.5),
    dot(12, 17.5),
    dot(15.5, 17.5),
  ],
  'chain-lock': (p) => [
    poly(
      [
        [1.49, 5.74],
        [5.02, 2.2],
        [10.68, 7.86],
        [7.14, 11.4],
      ],
      [2.4, 2.4, 2.4, 2.4],
      p,
    ),
    poly(
      [
        [4.99, 9.24],
        [8.52, 5.7],
        [14.18, 11.36],
        [10.64, 14.9],
      ],
      [2.4, 2.4, 2.4, 2.4],
      p,
    ),
    rect(13.5, 15, 8, 6.5, R(1.5, p, 3.25)),
    path('M15 15L15 13A2.5 2.5 0 0 1 20 13L20 15'),
  ],
  'door-viewer': (p) => [
    rect(5, 3, 14, 18, R(1.5, p, 7)),
    round(12, 9, 3, p),
    dot(12, 9),
    path('M14 15L16 15'),
    path('M3 21L21 21'),
  ],
  'alarm-siren': (p) => [
    path('M7 17.5L7 13A5 5 0 0 1 17 13L17 17.5'),
    rect(4.5, 17.5, 15, 3.5, R(1, p, 1.75)),
    path('M12 3L12 5'),
    path('M4.5 6L6 7.5'),
    path('M19.5 6L18 7.5'),
  ],
  'glass-break-sensor': (p) => [
    rect(3, 3, 13, 18, R(1.5, p, 6.5)),
    pline(
      [
        [9.5, 3],
        [8, 9.5],
        [12, 13],
        [7, 16],
        [8, 21],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M8 9.5L3 11.5'),
    path('M11.65 12.97L16 11.5'),
    path('M19 9q2 3 0 6'),
  ],
  'barbed-wire': () => [
    path('M2.5 8L21.5 8'),
    path('M2.5 16L21.5 16'),
    path('M6 5.5L9 10.5M9 5.5L6 10.5M15 5.5L18 10.5M18 5.5L15 10.5'),
    path('M6 13.5L9 18.5M9 13.5L6 18.5M15 13.5L18 18.5M18 13.5L15 18.5'),
  ],
  'dome-camera': (p) => [
    rect(3, 5.5, 18, 5, R(1.5, p, 2.5)),
    path('M5 10.5C5 14.5 8 18.5 12 18.5S19 14.5 19 10.5'),
    round(12, 13.5, 2.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'faraday-bag': P(5, ['click'], press(1, [12, 7], 0.9)),
  'biometric-door': P(4, ['pulse'], pop([2, 3], [18, 12], 0.12)),
  'panic-button': P(4, ['click'], press([1, 2, 3], [12, 12], 0.9)),
  'keypad-lock': P(8, ['click'], press(1, [12, 9.5], 0.9)),
  'chain-lock': P(4, ['sway'], swing([2, 3], [17.5, 11], 8)),
  'door-viewer': P(5, ['peek'], pop([1, 2], [12, 9], 0.15)),
  'alarm-siren': P(5, ['flash'], pop([2, 3, 4], [12, 13], 0.15)),
  'glass-break-sensor': P(5, ['shake'], rattle([1, 2, 3], [9.5, 12], 0.8)),
  'barbed-wire': P(4, ['shake'], rattle(ALL, [12, 12], 0.8)),
  'dome-camera': P(3, ['scan'], lift(2, [12, 13.5], 0.9)),
}
