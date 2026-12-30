// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'big-ben': 'places',
  'tower-bridge': 'places',
  stonehenge: 'places',
  colosseum: 'places',
  'leaning-tower': 'places',
  'trevi-fountain': 'places',
  'saint-peters-basilica': 'places',
  'florence-dome': 'places',
  'rialto-bridge': 'places',
}

export const recipes: Record<string, Recipe> = {
  'big-ben': (p) => [
    rect(7.5, 8, 9, 13.5, R(0.8, p, 4.5)),
    path('M7.73 8.23L12 2.5L16.27 8.23'),
    round(12, 13, 2.5, p),
    path('M10.5 18L10.5 21.5'),
    path('M13.5 18L13.5 21.5'),
  ],
  'tower-bridge': () => [
    path('M5 21.5L5 7.5L7 3.5L9 7.5L9 21.5M15 21.5L15 7.5L17 3.5L19 7.5L19 21.5'),
    path('M9 10L15 10'),
    path('M2.5 16.5L21.5 16.5'),
    path('M5 10C4.5 13 3.8 14.5 2.5 16.5M19 10C19.5 13 20.2 14.5 21.5 16.5'),
  ],
  stonehenge: (p) => [
    poly(
      [
        [2.5, 5],
        [12, 5],
        [12, 8.5],
        [11.5, 8.5],
        [11.5, 19.5],
        [8.5, 19.5],
        [8.5, 8.5],
        [6, 8.5],
        [6, 19.5],
        [3, 19.5],
        [3, 8.5],
        [2.5, 8.5],
      ],
      [0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2],
      p,
    ),
    poly(
      [
        [14, 8.5],
        [21.5, 8.5],
        [21.5, 12],
        [21, 12],
        [21, 19.5],
        [19, 19.5],
        [19, 12],
        [16.5, 12],
        [16.5, 19.5],
        [14.5, 19.5],
        [14.5, 12],
        [14, 12],
      ],
      [0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2],
      p,
    ),
    path('M3.01 19.5L20.99 19.5'),
  ],
  colosseum: () => [
    path('M2.5 20L2.5 7.5C5.5 5.5 8.5 4.5 12 4.5L12 9C16 9 19 9.8 21.5 11L21.5 20Z'),
    path('M2.5 13L21.5 13'),
    path(
      'M5 20L5 17.5C5 15.5 8 15.5 8 17.5L8 20M10.5 20L10.5 17.5C10.5 15.5 13.5 15.5 13.5 17.5L13.5 20M16 20L16 17.5C16 15.5 19 15.5 19 17.5L19 20',
    ),
    path('M6.5 9L6.5 10.5M10 8L10 10.5'),
  ],
  'leaning-tower': (p) => [
    poly(
      [
        [7, 21],
        [10, 5],
        [17, 5],
        [14, 21],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M9.25 9L16.25 9'),
    path('M8.5 13L15.5 13'),
    path('M7.75 17L14.75 17'),
    poly(
      [
        [11.5, 5],
        [12, 2.5],
        [15.5, 2.5],
        [15, 5],
      ],
      [0.3, 0.3, 0.3, 0.3],
      p,
    ),
    path('M2.5 21L21.5 21'),
  ],
  'trevi-fountain': (p) => [
    path('M2.5 3.5L21.5 3.5'),
    path('M5 3.5L5 15M19 3.5L19 15'),
    path('M8.5 15L8.5 10C8.5 5.3 15.5 5.3 15.5 10L15.5 15'),
    round(12, 10.5, 1, p),
    path('M2.5 15L21.5 15C20.5 18.5 17 21 12 21S3.5 18.5 2.5 15Z'),
    path('M7 18C8 17.3 9 17.3 10 18S12 18.7 13 18S15 17.3 16 18'),
  ],
  'saint-peters-basilica': (p) => [
    path('M12 2.5L12 6.5M10.8 3.8L13.2 3.8'),
    path('M7.5 13C7.5 8.5 9.5 6.5 12 6.5S16.5 8.5 16.5 13'),
    rect(3.5, 13, 17, 8.5, R(0.5, p, 4.25)),
    path('M8 13L8 21.5'),
    path('M12 13L12 21.5'),
    path('M16 13L16 21.5'),
  ],
  'florence-dome': (p) => [
    path('M4.5 16.5C4.5 11 7.5 7.5 10.5 6L13.5 6C16.5 7.5 19.5 11 19.5 16.5Z'),
    path('M10.5 6C9 9 8.5 12.5 8.5 16.5M13.5 6C15 9 15.5 12.5 15.5 16.5'),
    rect(10.5, 2.5, 3, 3.5, R(0.8, p, 1.5)),
    rect(4.5, 16.5, 15, 5, R(0.5, p, 2.5)),
  ],
  'rialto-bridge': () => [
    path('M2.5 21.5L2.5 15.5L12 10.5L21.5 15.5L21.5 21.5Z'),
    path('M6.5 21.5C6.5 13.5 17.5 13.5 17.5 21.5'),
    path('M3 11l9-5l9 5'),
    path('M6 9.4L6 13.6M9 7.7L9 12M15 7.7L15 12M18 9.4L18 13.6'),
    path('M10 4.8L12 2.5L14 4.8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'big-ben': P(5, ['chime'], pop(2, [12, 13], 0.12)),
  'tower-bridge': P(4, ['lift'], lift(2, [12, 16.5], -1)),
  stonehenge: P(3, ['rise'], lift([0, 1], [12, 19.5], 0.8)),
  colosseum: P(4, ['rise'], pop(ALL, [12, 20], 0.06)),
  'leaning-tower': P(6, ['lean'], swing([0, 1, 2, 3, 4], [10.5, 21], 5)),
  'trevi-fountain': P(6, ['flow'], rattle(5, [11.5, 18], 0.8)),
  'saint-peters-basilica': P(6, ['rise'], pop(ALL, [12, 21.5], 0.06)),
  'florence-dome': P(4, ['rise'], pop(ALL, [12, 21.5], 0.06)),
  'rialto-bridge': P(5, ['rise'], pop(ALL, [12, 21.5], 0.06)),
}
