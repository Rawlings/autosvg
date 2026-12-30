// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, press, pulse, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  spear: 'design',
  halberd: 'design',
  'mace-weapon': 'design',
  cannon: 'design',
  catapult: 'design',
  trebuchet: 'design',
  'royal-scepter': 'design',
  'royal-orb': 'design',
  'ancient-coin': 'design',
  'dinosaur-skull': 'design',
}

export const recipes: Record<string, Recipe> = {
  spear: () => [
    path('M3.5 20.5L14 10'),
    path('M20.5 3.5C21 7.5 19.5 11.5 15.5 12.5L11.5 8.5C12.5 4.5 16.5 3 20.5 3.5Z'),
    path('M13 11l6-6'),
  ],
  halberd: () => [
    path('M9.5 21.5L9.5 7'),
    path('M9.5 2.5L11 7L8 7Z'),
    path('M9.5 8.5C13 8 15.5 6.5 18 4C20 8.5 20 11.5 18 16C15.5 13.5 13 12.5 9.5 12.5'),
    path('M9.5 9L5 10.5L9.5 12'),
  ],
  'mace-weapon': (p) => [
    path('M3.5 20.5L11.67 12.33'),
    round(14.5, 9.5, 4, p),
    path('M14.5 5.5L14.5 2.5M18.5 9.5L21.5 9.5M17.3 6.7L19.8 4.2M11.7 6.7L9.2 4.2M17.3 12.3L19.8 14.8'),
    path('M4.5 17L7 19.5'),
  ],
  cannon: (p) => [
    path('M3 9.5L4.5 6L20 4L21.5 9L6.5 13C4.5 13.5 2.5 11.5 3 9.5Z'),
    round(9.5, 15.5, 5, p),
    round(9.5, 15.5, 1, p),
    path('M13.84 17.98L20 20.5'),
  ],
  catapult: (p) => [
    rect(3, 15, 18, 2.5, R(0.5, p, 1.25)),
    round(6.5, 20, 1.5, p),
    round(17.5, 20, 1.5, p),
    path('M8 15L17.33 5.55'),
    path('M16.5 2.5C16 5 18.5 7.5 21 7'),
    path('M9.5 15L13 9.5L16 15'),
  ],
  trebuchet: (p) => [
    path('M8 20.5L12.5 9L16.5 20.5'),
    path('M5 20.5L20 20.5'),
    path('M3.5 4L20 12.5'),
    rect(17.5, 12.5, 4, 4, R(0.5, p, 2)),
    path('M3.5 4L3.5 9.04'),
    round(4, 10.5, 1.5, p),
  ],
  'royal-scepter': (p) => [
    path('M12 9L12 19.5'),
    path('M12 2.5C14 4 14 7 12 9C10 7 10 4 12 2.5Z'),
    path('M12 9C8 9 6 7 7 4.5C9 4.5 10 5.5 9.5 7M12 9C16 9 18 7 17 4.5C15 4.5 14 5.5 14.5 7'),
    path('M9.5 12L14.5 12'),
    round(12, 20.5, 1, p),
  ],
  'royal-orb': (p) => [
    round(12, 14.5, 7, p),
    path('M5 14.5L19 14.5M12 7.5L12 14.5'),
    path('M12 2.5L12 7.5'),
    path('M9.5 4.5L14.5 4.5'),
  ],
  'ancient-coin': () => [
    path('M11 3C15.5 2.5 20.5 5.5 20.5 11.5S17 21.5 12 21.5S3 17.5 3 12S6.5 3.5 11 3Z'),
    path(
      'M10 18L10 15C8 14 7.5 12.5 7.5 11C7.5 8 9.5 6.5 12 6.5S15.8 8.2 16 11C16.1 12 16.8 12.8 17.3 13.5L16 13.5L16 15C16 16 15.2 16.5 14 16.3L14 18',
    ),
  ],
  'dinosaur-skull': (p) => [
    path('M3 12C3 6.5 7 4 11.5 4C16 4 16.5 6.5 21 7.5C21.5 9 21.5 10.5 21 12L12 12.5L10 15.5L6 15.5C4 15 3 14 3 12Z'),
    round(8, 10, 2, p),
    dot(18, 9.5),
    path('M13 12.5L14 14.5L15.5 12.5L17 14.5L18.48 12.14'),
    path('M6 17.5C7.5 20 10.5 21 14 19.5L20 16.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  spear: P(3, ['thrust'], press(ALL, [12.05, 11.95], 1.2)),
  halberd: P(4, ['guard'], swing(ALL, [9.5, 21.5], 6)),
  'mace-weapon': P(4, ['strike'], swing(ALL, [3.5, 20.5], -8)),
  cannon: P(4, ['fire'], press(0, [12.21, 8.54], 1.2)),
  catapult: P(6, ['launch'], swing([3, 4], [8, 15], -14)),
  trebuchet: P(6, ['launch'], swing([2, 3, 4, 5], [12.5, 8.5], 14)),
  'royal-scepter': P(5, ['command'], swing(ALL, [12, 21], 10)),
  'royal-orb': P(4, ['glint'], swing(ALL, [12, 21.5], 6)),
  'ancient-coin': P(
    2,
    ['flip'],
    on(ALL, [11.75, 12.22], pulse(1, { t: 0, w: 0.6, h: -0.4 })),
    on(1, [12.4, 12.25], pulse(1, { t: 0.3, w: 0.6, s: 0.06 })),
  ),
  'dinosaur-skull': P(5, ['chomp'], swing(4, [6, 16], 12)),
}
