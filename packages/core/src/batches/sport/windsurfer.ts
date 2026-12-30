// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  windsurfer: 'sport',
  'foil-board': 'sport',
  'whitewater-raft': 'sport',
  'river-tube': 'sport',
  'rowing-shell': 'sport',
  canoe: 'sport',
  'dry-bag': 'sport',
  'rash-guard': 'sport',
  'lifeguard-chair': 'sport',
}

export const recipes: Record<string, Recipe> = {
  windsurfer: () => [
    path('M10 17.5L12 2.5C17 5 20 10.5 18.5 14.5Z'),
    path('M10.8 11.5C13.8 13 16.8 13 18.85 11.5'),
    path('M2.5 17.5L19.5 17.5C20.5 17.5 21.5 17 21.5 17C21 19.5 18.5 21 16 21L7 21C4.5 21 2.5 19.5 2.5 17.5Z'),
  ],
  'foil-board': () => [
    path('M3 6L18 6C20 6 21 5 21.5 3.5C22 6.5 20.5 8.5 18 8.5L5 8.5C3.5 8.5 3 7.5 3 6Z'),
    path('M12 8.5L12 18'),
    path('M5 18h13'),
    path('M7 18C6 19.5 4.5 20.5 2.5 20.5M18 18C18 19.5 19 20.5 21 20.5'),
  ],
  'whitewater-raft': (p) => [
    path(
      'M5.5 9.5L18.5 9.5C20.5 9.5 21.5 10.7 21.5 12.25S20.5 15 18.5 15L5.5 15C3.5 15 2.5 13.8 2.5 12.25S3.5 9.5 5.5 9.5Z',
    ),
    round(8.5, 5, 2, p),
    round(15.5, 5, 2, p),
    path('M2.5 18.5C4 16.5 5.5 16.5 7 18.5S10 20.5 11.5 18.5S14.5 16.5 16 18.5S19 20.5 20.5 18.5'),
  ],
  'river-tube': () => [
    path('M2.5 9C2.5 6 6.5 4 12 4S21.5 6 21.5 9S17.5 14 12 14S2.5 12 2.5 9Z'),
    path('M8 8.5C8 7.5 9.8 6.5 12 6.5S16 7.5 16 8.5S14.2 10.5 12 10.5S8 9.5 8 8.5Z'),
    path('M2.5 18.5C4 17 5.5 17 7 18.5S10 20 11.5 18.5S14.5 17 16 18.5S19 20 20.5 18.5'),
  ],
  'rowing-shell': () => [
    path('M2.5 12C6 10.5 9 10 12 10S18 10.5 21.5 12C18 13.5 15 14 12 14S6 13.5 2.5 12Z'),
    path('M8.96 10.19L6 3.5'),
    path('M16.03 10.34L13 3.5'),
    path('M8.96 13.81L6 20.5'),
    path('M16.03 13.66L13 20.5'),
  ],
  canoe: () => [
    path(
      'M2.5 11C4.5 14 6.5 15 9 15L15 15C17.5 15 19.5 14 21.5 11C21.5 16.5 18.5 20.5 15 20.5L9 20.5C5.5 20.5 2.5 16.5 2.5 11Z',
    ),
    path('M7 3.5L14 15'),
    path('M7 3.5C5.5 2 3 3 3.5 5S6 9 7.5 8S8.5 5 7 3.5Z'),
  ],
  'dry-bag': (p) => [
    path('M7 7.5L17 7.5L18 19C18 20.5 17 21.5 15.5 21.5L8.5 21.5C7 21.5 6 20.5 6 19Z'),
    rect(6, 4.5, 12, 3, R(1, p, 1.5)),
    pline(
      [
        [9, 4.5],
        [9, 2.5],
        [15, 2.5],
        [15, 4.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 7.5L12 13'),
    rect(10, 13, 4, 3.5, R(1, p, 1.75)),
  ],
  'rash-guard': () => [
    path(
      'M9 3C9.5 4.5 10.5 5 12 5S14.5 4.5 15 3L19 5L21.5 15L18.5 16L17 10L17 20C17 20.5 16.5 21 16 21L8 21C7.5 21 7 20.5 7 20L7 10L5.5 16L2.5 15L5 5Z',
    ),
    path('M7 14C9 12.5 10.5 12.5 12 14S15 15.5 17 14'),
  ],
  'lifeguard-chair': (p) => [
    path('M8 13L5 21.5'),
    path('M16 13L19 21.5'),
    path('M5.5 13L18.5 13'),
    path('M6.39 17.5L17.61 17.5'),
    rect(7.5, 2.5, 9, 10.5, R(1.5, p, 4.5)),
    path('M12 5.5L12 9.5'),
    path('M10 7.5L14 7.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  windsurfer: P(3, ['swing'], swing([0, 1], [10, 17.5], 6)),
  'foil-board': P(4, ['lift'], lift(ALL, [12.05, 20.5], 1)),
  'whitewater-raft': P(4, ['rattle'], rattle(ALL, [12, 11.5], 0.6)),
  'river-tube': P(3, ['lift'], lift([0, 1], [12, 14], 1)),
  'rowing-shell': P(5, ['swing'], swing([1, 2], [11.02, 6.92], 8)),
  canoe: P(3, ['swing'], swing([1, 2], [14, 15], 8)),
  'dry-bag': P(5, ['swing'], swing(ALL, [12, 2.5], 6)),
  'rash-guard': P(2, ['press'], press(ALL, [12, 21], 1)),
  'lifeguard-chair': P(7, ['lift'], lift(ALL, [12, 21.5], 1)),
}
