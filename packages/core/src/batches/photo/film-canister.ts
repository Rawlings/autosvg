// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'film-canister': 'photo',
  'film-strip': 'photo',
  'film-projector': 'photo',
  'projection-screen': 'photo',
  'editing-reel': 'photo',
  'jog-wheel': 'photo',
  'tripod-head': 'photo',
  teleprompter: 'photo',
  'drone-camera': 'photo',
}

export const recipes: Record<string, Recipe> = {
  'film-canister': (p) => [
    rect(3.5, 5.5, 11, 14, R(2, p, 5.5)),
    rect(6.5, 2.5, 5, 3, R(1, p, 1.5)),
    path('M7 19.5L7 21.5L11 21.5L11 19.5'),
    path('M14.5 8.5L21.5 8.5L21.5 14C18 14 18 17 14.5 17'),
    dot(18, 11),
    path('M3.5 9L14.5 9'),
  ],
  'film-strip': (p) => [
    rect(4.5, 2.5, 15, 19, R(2, p, 7.5)),
    path('M8.5 2.5L8.5 21.5'),
    path('M15.5 2.5L15.5 21.5'),
    path('M8.5 12L15.5 12'),
    path('M4.5 7.5L8.5 7.5M4.5 12L8.5 12M4.5 16.5L8.5 16.5'),
    path('M15.5 7.5L19.5 7.5M15.5 12L19.5 12M15.5 16.5L19.5 16.5'),
  ],
  'film-projector': (p) => [
    round(7.5, 7, 4.5, p),
    round(16, 8, 3.5, p),
    rect(3, 11.5, 15, 8, R(2, p, 4)),
    path('M18 14L21.5 12.5L21.5 18.5L18 17'),
    path('M6 19.5L6 21.5M15 19.5L15 21.5'),
    dot(7.5, 7),
  ],
  'projection-screen': (p) => [
    rect(2.5, 2.5, 19, 3.5, R(1, p, 1.75)),
    path('M4 6V15H20V6'),
    path('M12 15L12 21.5'),
    path('M7 21.5L12 17.5L17 21.5'),
  ],
  'editing-reel': (p) => [
    round(11, 12, 8.5, p),
    round(11, 8, 2, p),
    round(7.5, 14, 2, p),
    round(14.5, 14, 2, p),
    dot(11, 12),
    path('M11 20.5L21.5 20.5'),
  ],
  'jog-wheel': (p) => [
    round(12, 14, 7.5, p),
    round(12, 10.5, 2, p),
    path('M5 5.5C9 2 15 2 19 5.5'),
    path('M5 2.8L5 5.5L8 5.5'),
    path('M19 2.8L19 5.5L16 5.5'),
  ],
  'tripod-head': (p) => [
    rect(8, 3, 12, 3.5, R(1, p, 1.75)),
    rect(11, 6.5, 7, 8, R(1.5, p, 3.5)),
    round(14.5, 10.5, 1.5, p),
    path('M11 11L4 18'),
    rect(10, 14.5, 9, 3.5, R(1, p, 1.75)),
    path('M12 18L10 21.5M17 18L19 21.5'),
  ],
  teleprompter: (p) => [
    rect(3, 3, 18, 13, R(2, p, 6.5)),
    path('M9.5 7L17 7'),
    path('M9.5 12L14 12'),
    path('M5.5 8L7.5 9.5L5.5 11Z'),
    path('M12 16L12 21'),
    path('M7 21L17 21'),
  ],
  'drone-camera': (p) => [
    path('M2.5 4L9.5 4M14.5 4L21.5 4'),
    path('M6 4L6 8.5L18 8.5L18 4'),
    rect(9, 6.5, 6, 6, R(2, p, 3)),
    path('M12 12.5L12 14.5'),
    round(12, 17.5, 3, p),
    dot(12, 17.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'film-canister': P(6, ['rattle'], rattle(ALL, [12.5, 21.5], 0.8)),
  'film-strip': P(6, ['advance'], lift(ALL, [12, 12], 0.8)),
  'film-projector': P(6, ['roll'], swing([0, 5], [7.5, 7], 30)),
  'projection-screen': P(4, ['unroll'], press(1, [12, 6], 1)),
  'editing-reel': P(6, ['spin'], swing([1, 2, 3], [11, 12], 30)),
  'jog-wheel': P(5, ['jog'], swing(1, [12, 14], 40)),
  'tripod-head': P(6, ['pan'], swing([0, 1, 2, 3], [14.5, 10.5], -8)),
  teleprompter: P(6, ['scroll'], lift([1, 2], [13.25, 9.5], 1.2)),
  'drone-camera': P(6, ['hover'], lift(ALL, [12, 12.25], 1.2)),
}
