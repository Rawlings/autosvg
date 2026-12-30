// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, rattle, stagger, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  autogyro: 'transport',
  'tandem-rotor-helicopter': 'transport',
  'cargo-helicopter': 'transport',
  'ultralight-plane': 'transport',
  'water-bomber': 'transport',
  'refueling-plane': 'transport',
  'concorde-jet': 'transport',
  'airship-mast': 'transport',
  'air-taxi': 'transport',
  'weather-balloon': 'transport',
}

export const recipes: Record<string, Recipe> = {
  autogyro: (p) => [
    path('M3 3.5L21 3.5'),
    path('M13 3.5L13 10.5'),
    path('M3 14.5C3 12 6 10.5 9.5 10.5L13 10.5C14 10.5 14.5 11.5 14.5 12.5L14.5 16.5L6 16.5C4 16.5 3 16 3 14.5Z'),
    path('M14.5 13.5L19 13.5'),
    poly(
      [
        [19, 9.5],
        [21.5, 9.5],
        [21.5, 16.5],
        [19, 16.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(9, 19, 2, p),
  ],
  'tandem-rotor-helicopter': (p) => [
    path('M3 12C3 10 4.5 9 6.5 9H21V16H7C4.5 16 3 14.5 3 12z'),
    path('M2.5 4.5L11 4.5'),
    path('M13 4.5L21.5 4.5'),
    path('M6.75 4.5L6.75 9'),
    path('M17.25 4.5L17.25 9'),
    round(7.5, 18.5, 2, p),
    round(17, 18.5, 2, p),
  ],
  'cargo-helicopter': (p) => [
    path('M3 3L18 3'),
    path('M10.5 3L10.5 6.5'),
    path('M4 10C4 8 6 6.5 8.5 6.5H13L16 9H21.5V11H15L13 13H7C5 13 4 12 4 10z'),
    path('M10.5 13L10.5 15.5'),
    path('M7.15 18.65L10.5 15.5L13.85 18.65'),
    rect(7, 18.5, 7, 3, R(0.5, p, 1.5)),
  ],
  'ultralight-plane': (p) => [
    path('M2.5 7.5C7 2.5 17 2.5 21.5 7.5Z'),
    path('M8 7.5L11 15.5'),
    path('M16 7.5L11 15.5'),
    path('M7 15.5L17 15.5'),
    round(8, 18.5, 2, p),
    round(16, 18.5, 2, p),
  ],
  'water-bomber': (p) => [
    path('M2.5 7.5C2.5 6 4 5 6 5H17L19.5 2.5H21.5V8C18 9.5 14 10 11 10H6C4 10 2.5 9 2.5 7.5z'),
    poly(
      [
        [9, 7.5],
        [14, 7.5],
        [17.5, 12],
        [14.5, 12],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M6 13C5 14.5 4.5 15 4.5 16C4.5 16.8 5.2 17.5 6 17.5S7.5 16.8 7.5 16C7.5 15 7 14.5 6 13z'),
    path('M10.5 16C9.5 17.5 9 18 9 19C9 19.8 9.7 20.5 10.5 20.5S12 19.8 12 19C12 18 11.5 17.5 10.5 16z'),
    path('M15.5 14.5C14.5 16 14 16.5 14 17.5C14 18.3 14.7 19 15.5 19S17 18.3 17 17.5C17 16.5 16.5 16 15.5 14.5z'),
  ],
  'refueling-plane': (p) => [
    path('M3 6C3 5 4 4 6 4H17L19 2.5H21.5L20.5 8C18 9 16 9 12 9H6C4 9 3 7.5 3 6z'),
    poly(
      [
        [9, 9],
        [14, 9],
        [9, 13],
        [7, 13],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M16.99 8.86L12 17'),
    poly(
      [
        [7, 17],
        [13, 17],
        [17, 19],
        [13, 19.5],
        [11, 21],
        [7, 19.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'concorde-jet': () => [
    path(
      'M12 2.5C13 4 13.2 6 13.2 8.5C14 12 17 15 19.5 18L13.2 17.5L13 19L15 21.5H9L11 19L10.8 17.5L4.5 18C7 15 10 12 10.8 8.5C10.8 6 11 4 12 2.5z',
    ),
  ],
  'airship-mast': (p) => [
    path('M2.5 8C2.5 5 6 3.5 10 3.5S18 7 18 8S14 12.5 10 12.5S2.5 11 2.5 8z'),
    path('M18 8L21.5 8'),
    path('M19.5 8L19.5 21.5'),
    path('M16 21.5L21.5 21.5'),
    rect(8, 12.5, 5, 3, R(1, p, 1.5)),
  ],
  'air-taxi': () => [
    path('M5 13C5 9.5 8 8 12 8S19 9.5 19 13C19 15 17 16.5 12 16.5S5 15 5 13Z'),
    path('M5 12L19 12'),
    path('M5 12L3 6'),
    path('M19 12L21 6'),
    path('M2.5 4L7 4'),
    path('M17 4L21.5 4'),
    path('M7 20L17 20'),
  ],
  'weather-balloon': (p) => [
    round(12, 9, 6.5, p),
    path('M12 15.5L12 18'),
    rect(9.5, 18, 5, 3.5, R(0.5, p, 1.75)),
    path('M8.5 7.5L9 6.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  autogyro: P(6, ['flicker'], flicker(0, [13, 3.5])),
  'tandem-rotor-helicopter': P(7, ['flicker'], flicker(1, [6.75, 4.5]), flicker(2, [17.25, 4.5])),
  'cargo-helicopter': P(6, ['swing'], swing([3, 4, 5], [10.5, 13], 10)),
  'ultralight-plane': P(6, ['swing'], swing(ALL, [12, 4.5], 6)),
  'water-bomber': P(5, ['lift'], ...stagger([2, 3, 4], { x: 0, y: 1 })),
  'refueling-plane': P(4, ['rattle'], rattle(3, [11.4, 18.97], 0.8)),
  'concorde-jet': P(1, ['lift'], lift(ALL, [12, 12], 1)),
  'airship-mast': P(5, ['swing'], swing([0, 4], [18, 8], 5)),
  'air-taxi': P(7, ['flicker'], flicker(4, [4.75, 4]), flicker(5, [19.25, 4])),
  'weather-balloon': P(4, ['lift'], lift(ALL, [12, 12], 1.2)),
}
