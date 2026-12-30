// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop, press, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'copy-link': 'actions',
  'unlink-chain': 'actions',
  'pin-note': 'actions',
  'snooze-clock': 'actions',
  'mute-bell': 'actions',
  'bell-ringing': 'actions',
  'inbox-zero': 'actions',
  'empty-box': 'actions',
  'hamburger-menu': 'actions',
  'close-circle': 'actions',
}

export const recipes: Record<string, Recipe> = {
  'copy-link': (p) => [
    rect(8, 8, 13, 13, R(2.5, p, 6.5)),
    path('M4.5 15.5C3.6 15.3 3 14.6 3 13.5L3 5C3 3.8 3.8 3 5 3L13.5 3C14.6 3 15.3 3.6 15.5 4.5'),
    path('M13.8 12.5L14.5 11.8C15.5 10.8 17 10.8 18 11.8S19 14.3 18 15.3L17.2 16.1'),
    path('M15.2 16.5L14.5 17.2C13.5 18.2 12 18.2 11 17.2S10 14.7 11 13.7L11.8 12.9'),
    path('M13 16L16 13'),
  ],
  'unlink-chain': () => [
    path('M11 8L14 5C15.4 3.6 17.6 3.6 19 5S20.4 8.6 19 10L16 13'),
    path('M13 16L10 19C8.6 20.4 6.4 20.4 5 19S3.6 15.4 5 14L8 11'),
    path('M7.5 3L7.5 5.5M3 7.5L5.5 7.5'),
    path('M16.5 21L16.5 18.5M21 16.5L18.5 16.5'),
  ],
  'pin-note': (p) => [
    path(
      'M6.5 6L5 6C4.2 6 3.5 6.7 3.5 7.5L3.5 19.5C3.5 20.3 4.2 21 5 21L19 21C19.8 21 20.5 20.3 20.5 19.5L20.5 7.5C20.5 6.7 19.8 6 19 6L17.5 6',
    ),
    poly(
      [
        [9.5, 3],
        [14.5, 3],
        [14, 6.5],
        [16, 9],
        [8, 9],
        [10, 6.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 9L12 11.5'),
    path('M7.5 14.5L16.5 14.5'),
    path('M7.5 17.5L13 17.5'),
  ],
  'snooze-clock': (p) => [
    round(9.5, 14.5, 6.5, p),
    pline(
      [
        [9.5, 11],
        [9.5, 14.5],
        [12, 16],
      ],
      [0, 1, 0],
      p,
    ),
    path('M15 3.5L20.5 3.5L15 9L20.5 9'),
  ],
  'mute-bell': () => [
    path('M9 4.8C9.9 4.3 10.9 4 12 4C15.3 4 18 6.7 18 10L18 14'),
    path('M6.3 8.2C6.1 8.8 6 9.4 6 10L6 15.5L4.5 17L17 17'),
    path('M10 20.5L14 20.5'),
    path('M3.5 3.5L20.5 20.5'),
  ],
  'bell-ringing': () => [
    path('M7 16L7 11C7 8 9.2 5.5 12 5.5S17 8 17 11L17 16L18.5 17.5L5.5 17.5Z'),
    path('M10 21L14 21'),
    path('M12 3L12 5.5'),
    path('M2.8 9.5C3 7 4.3 5 6.3 3.8'),
    path('M21.2 9.5C21 7 19.7 5 17.7 3.8'),
  ],
  'inbox-zero': (p) => [
    path('M3 14L8 14L9.5 16.5L14.5 16.5L16 14L21 14L21 19C21 20 20.5 20.5 19.5 20.5L4.5 20.5C3.5 20.5 3 20 3 19Z'),
    path('M3 14L5.5 9.5'),
    path('M21 14L18.5 9.5'),
    pline(
      [
        [8, 7],
        [11, 10],
        [16.5, 4],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'empty-box': (p) => [
    path('M5 10.5L5 19C5 20 5.5 20.5 6.5 20.5L17.5 20.5C18.5 20.5 19 20 19 19L19 10.5'),
    poly(
      [
        [5, 10.5],
        [12, 10.5],
        [9, 14],
        [2.5, 14],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [12, 10.5],
        [19, 10.5],
        [21.5, 14],
        [15, 14],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 3.5L12 6.5'),
    path('M6.5 4.5L8.5 7'),
    path('M17.5 4.5L15.5 7'),
  ],
  'hamburger-menu': () => [path('M4 6L20 6'), path('M4 12L20 12'), path('M4 18L20 18')],
  'close-circle': (p) => [round(12, 12, 9, p), path('M9 9L15 15'), path('M15 9L9 15')],
}

export const poses: Record<string, PoseSpec> = {
  'copy-link': P(5, ['copy'], lift([2, 3, 4], [14.5, 14.5], 1)),
  'unlink-chain': P(4, ['break'], lift(0, [15.52, 8.47], 1), lift(1, [8.48, 15.52], -1)),
  'pin-note': P(5, ['pin'], press([1, 2], [12, 7.25], 1)),
  'snooze-clock': P(3, ['snooze'], lift(2, [17.75, 6.25], 1)),
  'mute-bell': P(4, ['hush'], press(3, [12, 12], 0.8)),
  'bell-ringing': P(5, ['ring'], swing([0, 1, 2], [12, 3], 14)),
  'inbox-zero': P(4, ['done'], pop(3, [12.25, 6.89], 0.2)),
  'empty-box': P(6, ['empty'], pop([3, 4, 5], [12, 7], 0.2)),
  'hamburger-menu': P(3, ['menu'], ...stagger([0, 1, 2], { x: 1.5, y: 0 })),
  'close-circle': P(3, ['close'], swing([1, 2], [12, 12], 20)),
}
