// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tarot-card': 'play',
  'card-shuffler': 'play',
  'roulette-wheel': 'play',
  'slot-machine': 'play',
  'dice-tower': 'play',
  meeple: 'play',
  'game-pawn': 'play',
  'score-pad': 'play',
  'sand-timer': 'play',
}

export const recipes: Record<string, Recipe> = {
  'tarot-card': (p) => [
    rect(5, 2.5, 14, 19, R(2.5, p, 7)),
    path('M13.5 6C10 6 8.5 8 8.5 10S10.3 14 13 13.5C10 12.5 9.5 8 13.5 6Z'),
    path(
      'M14 14.5C14.3 16 14.7 16.5 16 16.7C14.7 17 14.3 17.5 14 19C13.7 17.5 13.3 17 12 16.7C13.3 16.5 13.7 16 14 14.5Z',
    ),
  ],
  'card-shuffler': (p) => [
    rect(3, 10.5, 18, 10, R(2, p, 5)),
    path('M8 16L16 16'),
    path('M5.5 10.5L4 5L10 3.5L11.8 10.5'),
    path('M12.2 10.5L14 3.5L20 5L18.5 10.5'),
  ],
  'roulette-wheel': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 5.5, p),
    round(12, 12, 1.5, p),
    path(
      'M12 2.5L12 6.5M12 17.5L12 21.5M2.5 12L6.5 12M17.5 12L21.5 12M5.3 5.3L8.1 8.1M15.9 15.9L18.7 18.7M18.7 5.3L15.9 8.1M8.1 15.9L5.3 18.7',
    ),
  ],
  'slot-machine': (p) => [
    rect(3, 4, 14.5, 17, R(2.5, p, 7.25)),
    rect(6, 8, 9, 6, R(1, p, 3)),
    path('M8.75 8L8.75 14M11.75 8L11.75 14'),
    path('M6 17.5L14.5 17.5'),
    pline(
      [
        [17.5, 13],
        [20, 13],
        [20, 8],
      ],
      [0, 1, 0],
      p,
    ),
    round(20, 6.5, 1.5, p),
  ],
  'dice-tower': (p) => [
    path('M3 21.5L3 2.5L6 2.5L6 5L10 5L10 2.5L13 2.5L13 21.5Z'),
    path('M5.5 21.5L5.5 17.5C5.5 14 10.5 14 10.5 17.5L10.5 21.5'),
    rect(16, 15.5, 5.5, 6, R(1.5, p, 2.75)),
    dot(19, 18.5),
    path('M5.5 9L10.5 11'),
  ],
  meeple: () => [
    path(
      'M12 2.5C14.2 2.5 15.5 4 15.5 5.8C15.5 6.5 15.3 7 15 7.5C18 8.3 21.5 10 21.5 12C21.5 13.3 19.7 13.5 17 13.5C18 16 20.5 18.5 20.5 20.5C20.5 21.2 20 21.5 19.3 21.5L14.5 21.5L12 17.5L9.5 21.5L4.7 21.5C4 21.5 3.5 21.2 3.5 20.5C3.5 18.5 6 16 7 13.5C4.3 13.5 2.5 13.3 2.5 12C2.5 10 6 8.3 9 7.5C8.7 7 8.5 6.5 8.5 5.8C8.5 4 9.8 2.5 12 2.5Z',
    ),
  ],
  'game-pawn': (p) => [
    round(12, 6.5, 4, p),
    path('M9.68 9.76C9.5 14 7 16.5 6 18.5L18 18.5C17 16.5 14.5 14 14.32 9.76'),
    rect(4.5, 18.5, 15, 3, R(1, p, 1.5)),
  ],
  'score-pad': (p) => [
    rect(4.5, 4, 15, 17.5, R(2, p, 7.5)),
    path('M8.5 2.5L8.5 5.5M12 2.5L12 5.5M15.5 2.5L15.5 5.5'),
    path('M8.5 10L8.5 17M11 10L11 17M13.5 10L13.5 17M16 10L16 17'),
    path('M7 16L17.5 11'),
  ],
  'sand-timer': (p) => [
    rect(4.5, 3, 15, 3, R(1, p, 1.5)),
    rect(4.5, 18, 15, 3, R(1, p, 1.5)),
    path('M8 6C8 9.5 11 10 11 12S8 14.5 8 18'),
    path('M16 6C16 9.5 13 10 13 12S16 14.5 16 18'),
    path('M5.5 6L5.5 18'),
    path('M18.5 6L18.5 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tarot-card': P(3, ['lift'], lift(ALL, [12, 21.5], 1), pop(2, [14, 16.75], 0.2)),
  'card-shuffler': P(4, ['rattle'], press(2, [7.9, 7], -0.8), press(3, [16.1, 7], -0.8)),
  'roulette-wheel': P(4, ['swing'], swing(ALL, [12, 12], 25)),
  'slot-machine': P(6, ['press'], press([4, 5], [19.5, 9], -1.5)),
  'dice-tower': P(
    5,
    ['rattle'],
    rattle([2, 3], [18.75, 18.5], 1),
    on([0, 1, 4], [8, 21.5], pulse(1, { t: 0, w: 0.6, r: -3 })),
  ),
  meeple: P(1, ['bounce'], lift(ALL, [12, 21.5], 1)),
  'game-pawn': P(3, ['bounce'], lift(ALL, [12, 21.5], 1.2)),
  'score-pad': P(4, ['lift'], lift(ALL, [12, 21.5], 1)),
  'sand-timer': P(6, ['swing'], swing(ALL, [12, 12], 6)),
}
