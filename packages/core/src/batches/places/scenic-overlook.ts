// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, pop, ramp, rattle, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'scenic-overlook': 'places',
  'rest-area': 'places',
  'welcome-arch': 'places',
  'border-post': 'places',
  'customs-booth': 'places',
  'passport-stamp': 'places',
  'audio-guide': 'places',
  'tour-flag': 'places',
  'hop-on-bus': 'places',
  'sightseeing-boat': 'places',
}

export const recipes: Record<string, Recipe> = {
  'scenic-overlook': () => [
    path('M2.5 12L8 4.5L11.5 9L14.5 6L21.5 12'),
    path('M2.5 14.5L21.5 14.5'),
    path('M4 14.5L4 20'),
    path('M9.3 14.5L9.3 20'),
    path('M14.7 14.5L14.7 20'),
    path('M20 14.5L20 20'),
  ],
  'rest-area': (p) => [
    path('M2.5 15L13 15'),
    path('M4.57 18.5L10.93 18.5'),
    path('M6 15L3.5 21.5'),
    path('M9.5 15L12 21.5'),
    round(17.5, 7, 4, p),
    path('M17.5 11L17.5 21.5'),
  ],
  'welcome-arch': (p) => [
    path('M3 21.5L3 15A9 8.5 0 0 1 21 15L21 21.5L17 21.5L17 15A5 4.5 0 0 0 7 15L7 21.5Z'),
    path('M12 6.5L12 2.77'),
    poly(
      [
        [12, 2.5],
        [17, 4],
        [12, 5.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  'border-post': (p) => [
    rect(3.5, 8, 4.5, 13.5, R(1, p, 2.25)),
    round(6, 5.5, 2.5, p),
    path('M8 12L21 12'),
    path('M8 15L21 15'),
    path('M11.5 12L13 15'),
    path('M15.5 12L17 15'),
  ],
  'customs-booth': (p) => [
    poly(
      [
        [3, 8],
        [6, 3.5],
        [18, 3.5],
        [21, 8],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(5, 8, 14, 13.5, R(1, p, 6.75)),
    round(12, 12.5, 2, p),
    path('M8.5 18C8.5 16 10 14.8 12 14.8S15.5 16 15.5 18'),
    path('M5 18L19 18'),
  ],
  'passport-stamp': (p) => [
    rect(4, 2.5, 16, 19, R(2.5, p, 8)),
    round(11, 9, 4, p),
    path('M9 9L13 9'),
    poly(
      [
        [9.66, 15.27],
        [16.51, 13.82],
        [17.34, 17.73],
        [10.49, 19.18],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'audio-guide': (p) => [
    rect(5.5, 3, 9, 18.5, R(3, p, 4.5)),
    rect(8, 6, 4, 3.5, R(0.5, p, 1.75)),
    dot(8.5, 13),
    dot(11.5, 13),
    dot(8.5, 16.5),
    dot(11.5, 16.5),
    path('M17.5 8C19.5 10 19.5 13 17.5 15'),
  ],
  'tour-flag': (p) => [
    path('M12 2.5L12 21.5'),
    poly(
      [
        [12, 3],
        [20, 6],
        [12, 9],
      ],
      [1, 1, 1],
      p,
    ),
    round(6, 13.5, 2, p),
    path('M2.5 21.5C2.5 19 4 18 6 18S9.5 19 9.5 21.5'),
    round(18, 13.5, 2, p),
    path('M14.5 21.5C14.5 19 16 18 18 18S21.5 19 21.5 21.5'),
  ],
  'hop-on-bus': (p) => [
    rect(3, 8.5, 18, 9, R(2.5, p, 4.5)),
    path('M3 13L21 13'),
    path('M4.5 8.68L4.5 4.5M19.5 8.5L19.5 4.5M3 4.5L21 4.5M12 4.5L12 13'),
    round(7.5, 18.5, 1.5, p),
    round(16.5, 18.5, 1.5, p),
  ],
  'sightseeing-boat': (p) => [
    path('M2.5 12L21.5 12L19 16L5 16Z'),
    path('M4.5 12L4.5 5.96'),
    path('M17.5 12L17.5 5.96'),
    path('M3 6.5C7 4.5 15 4.5 19 6.5'),
    round(9, 9.5, 1, p),
    round(13.5, 9.5, 1, p),
    path('M2.5 18.5C4.1 17.5 5.7 17.5 7.25 18.5S10.4 19.5 12 18.5S15.15 17.5 16.75 18.5S19.9 19.5 21.5 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'scenic-overlook': P(6, ['pan'], rattle(0, [12, 8.25], 1)),
  'rest-area': P(6, ['sway'], swing([4, 5], [17.5, 21], 4)),
  'welcome-arch': P(3, ['wave'], flicker(2, [12, 4])),
  'border-post': withStates(
    P(6, ['lift', 'open'], swing([2, 3, 4, 5], [8, 13.5], -20), on([2, 3, 4, 5], [8, 13.5], ramp(2, { r: -40 }))),
    ['open'],
  ),
  'customs-booth': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'passport-stamp': P(4, ['stamp'], pop([1, 2], [11, 9], 0.15)),
  'audio-guide': P(7, ['play'], pop(6, [17.5, 11.5], 0.2)),
  'tour-flag': P(6, ['wave'], flicker(1, [12, 6])),
  'hop-on-bus': P(5, ['bounce'], lift(ALL, [12, 20], 1)),
  'sightseeing-boat': P(7, ['bob'], rattle(ALL, [12, 12.13], 0.8)),
}
