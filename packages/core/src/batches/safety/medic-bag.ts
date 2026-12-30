// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'medic-bag': 'safety',
  'call-box': 'safety',
  'dispatch-console': 'safety',
  'pager-beeper': 'safety',
  'flare-stick': 'safety',
  'rescue-buoy': 'safety',
  'throw-rope-bag': 'safety',
  'lifeguard-board': 'safety',
  'search-dog': 'safety',
  'saint-bernard-barrel': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'medic-bag': (p) => [
    poly(
      [
        [5, 8.5],
        [19, 8.5],
        [21, 20],
        [3, 20],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M9 8.5L9 6A2 2 0 0 1 11 4L13 4A2 2 0 0 1 15 6L15 8.5'),
    path('M12 11.5L12 17'),
    path('M9.25 14.25L14.75 14.25'),
  ],
  'call-box': (p) => [
    rect(6, 2.5, 12, 14, R(2.5, p, 6)),
    poly(
      [
        [9, 6],
        [11, 6],
        [11.5, 8.5],
        [10.5, 9.5],
        [12.5, 11.5],
        [13.5, 10.5],
        [16, 11],
        [16, 13],
        [13, 13.5],
        [9.5, 10],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 16.5L12 21'),
    path('M8 21L16 21'),
  ],
  'dispatch-console': (p) => [
    rect(2.5, 4, 8.5, 7.5, R(1.5, p, 3.75)),
    rect(13, 4, 8.5, 7.5, R(1.5, p, 3.75)),
    path('M6.75 11.5L6.75 15'),
    path('M17.25 11.5L17.25 15'),
    path('M2.5 15L21.5 15'),
    path('M4.5 15L4.5 20'),
    path('M19.5 15L19.5 20'),
  ],
  'pager-beeper': (p) => [
    rect(3, 9, 18, 11, R(2.5, p, 5.5)),
    rect(6, 12, 8.5, 5, R(1, p, 2.5)),
    dot(17.5, 12.5),
    dot(17.5, 16.5),
    pline(
      [
        [7, 9],
        [7, 6.5],
        [13, 6.5],
        [13, 9],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M18 3L18 6'),
    path('M20.5 5L19.5 6.5'),
  ],
  'flare-stick': (p) => [
    poly(
      [
        [3, 18.5],
        [11, 10.5],
        [13.5, 13],
        [5.5, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path(
      'M12.5 11.5C11 9 12 7 14.5 6C14.5 7.5 15 8 15.5 8C15.5 6 16.5 4 19 3C18.5 6 21 7.5 21 10.5C21 13.5 17.5 15 15.5 13.5z',
    ),
    path('M6 8L8 9'),
    path('M16 18L17 20'),
  ],
  'rescue-buoy': () => [
    path('M12 2.5C15 2.5 16 6.5 16 11.5L16 15.5C16 17.5 14.2 19 12 19S8 17.5 8 15.5L8 11.5C8 6.5 9 2.5 12 2.5Z'),
    path('M8.22 8L15.78 8'),
    path('M8 10C3.5 10 3.5 16 8 16'),
    path('M16 10C20.5 10 20.5 16 16 16'),
    path('M12 19C12 22 15.5 20.5 18 21.5'),
  ],
  'throw-rope-bag': (p) => [
    poly(
      [
        [11.5, 8.5],
        [20.5, 8.5],
        [19.5, 20.5],
        [12.5, 20.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M11.9 13L20.1 13'),
    path('M16 8.5C16 2.5 6.5 1.5 5.5 6.5C4.5 10.5 9.5 11.5 8.5 15.5C7.5 19.5 3.5 17.5 3.5 20.5'),
  ],
  'lifeguard-board': () => [
    path('M12 2.5C15.5 4.5 17 8 17 12.5C17 16.5 16 19.5 15 21L9 21C8 19.5 7 16.5 7 12.5C7 8 8.5 4.5 12 2.5Z'),
    path('M12 8.5L12 14.5'),
    path('M9 11.5L15 11.5'),
    path('M7.5 17L16.5 17'),
  ],
  'search-dog': () => [
    path(
      'M3 8.5C4.5 8.5 5 9.5 5.5 10.5L13 10.5L15 4.5L17 6.5L19 6.5L21 9L20 10.5L17.5 10.5L17 14.5L17 19.5L14.5 19.5L14.5 14.5L9.5 14.5L8 16.5L8 19.5L5.5 19.5L5.5 14C5 12.5 5 11.5 5.5 10.5',
    ),
    path('M10.5 10.5L10.5 14.5'),
    path('M13 10.5L13 14.5'),
  ],
  'saint-bernard-barrel': (p) => [
    path(
      'M12 2.5C14.5 2.5 16 3.5 17 5C19.5 5 20.5 8 20 12L17 13C16.5 14 15 14.5 12 14.5S7.5 14 7 13L4 12C3.5 8 4.5 5 7 5C8 3.5 9.5 2.5 12 2.5Z',
    ),
    dot(9.5, 7.5),
    dot(14.5, 7.5),
    path('M10.5 10.5L13.5 10.5L12 12Z'),
    rect(7.5, 16.5, 9, 5, R(2, p, 2.5)),
    path('M10 14.5L10 21.5'),
    path('M14 14.5L14 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'medic-bag': P(4, ['swing'], swing(ALL, [12, 4], 5)),
  'call-box': P(4, ['rattle'], rattle(1, [12.53, 9.73], 0.8)),
  'dispatch-console': P(7, ['pop'], pop(0, [6.75, 11.5], 0.1)),
  'pager-beeper': P(7, ['rattle'], rattle(ALL, [12, 11.5], 0.8)),
  'flare-stick': P(4, ['flicker'], flicker(1, [11.8, 14.09])),
  'rescue-buoy': P(5, ['swing'], swing(ALL, [12, 2.5], 6)),
  'throw-rope-bag': P(3, ['bounce'], lift([0, 1], [16, 20.5], 1)),
  'lifeguard-board': P(4, ['lift'], lift(ALL, [12, 21], 1)),
  'search-dog': P(3, ['bounce'], lift(ALL, [12, 19.5], 1)),
  'saint-bernard-barrel': P(7, ['swing'], swing([4, 5, 6], [12, 14.5], 8)),
}
