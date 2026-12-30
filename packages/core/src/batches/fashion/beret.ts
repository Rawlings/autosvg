// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  beret: 'fashion',
  'boater-hat': 'fashion',
  'bowler-hat': 'fashion',
  'cloche-hat': 'fashion',
  'cowboy-hat': 'fashion',
  'newsboy-cap': 'fashion',
  balaclava: 'fashion',
  headband: 'fashion',
}

export const recipes: Record<string, Recipe> = {
  beret: () => [
    path(
      'M3 14C3 10.5 7.5 7.5 12.5 7.5S21.5 10 21.5 13C21.5 15 19 16.5 17 17C13.5 16 10 16 7 17C4.5 16.5 3 15.5 3 14Z',
    ),
    path('M7 17L7 19C10.5 18 13.5 18 17 19L17 17'),
    path('M12.5 7.5L13.5 4.8'),
  ],
  'boater-hat': (p) => [
    pline(
      [
        [7, 15],
        [7.5, 6.5],
        [16.5, 6.5],
        [17, 15],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    rect(2.5, 15, 19, 3, R(1.5, p, 1.5)),
    path('M7.2 11.5L16.8 11.5'),
  ],
  'bowler-hat': () => [
    path('M6.5 18L6.5 11.5C6.5 7.5 9 5 12 5S17.5 7.5 17.5 11.5L17.5 18'),
    path('M3 14C2.5 17.5 6 18.5 12 18.5S21.5 17.5 21 14'),
    path('M6.5 13.5L17.5 13.5'),
  ],
  'cloche-hat': (p) => [
    path('M5.16 17.43C4.5 9.5 7.5 5 12 5S19.5 9.5 18.84 17.43'),
    path('M2.5 19C6 15.5 18 15.5 21.5 19'),
    path('M5.34 11.5C9.5 10 14.5 10 18.66 11.5'),
    round(8, 11, 2.5, p),
  ],
  'cowboy-hat': () => [
    path('M7 14.5L7.8 8C8.2 5 10 5 12 6.8C14 5 15.8 5 16.2 8L17 14.5'),
    path(
      'M2.5 11.5C3.5 16.5 7 18.5 12 18.5S20.5 16.5 21.5 11.5C20 13.5 18.5 14.5 17 14.5C15 14.5 14.5 15.5 12 15.5S9 14.5 7 14.5C5.5 14.5 4 13.5 2.5 11.5Z',
    ),
    path('M7.4 11.5C10 12.8 14 12.8 16.6 11.5'),
  ],
  'newsboy-cap': (p) => [
    path('M3 16C2 11.5 6 8 11.5 8S20.5 11.5 20 16Z'),
    path('M15 16C18 16 21.5 17 21.5 19C18.5 19.5 15.5 18.5 13 16'),
    path('M11.5 8C9 10 8 12.5 8 16'),
    round(11.5, 6.5, 1.5, p),
  ],
  balaclava: (p) => [
    path('M5 21V10.5C5 6 8 3 12 3S19 6 19 10.5V21'),
    rect(7.5, 8.5, 9, 5, R(2.5, p, 2.5)),
    dot(10, 11),
    dot(14, 11),
    path('M5 18.5L19 18.5'),
  ],
  headband: () => [
    path('M3.5 20.5C2 9.5 6.5 5 11.5 5S21 9.5 19.5 20.5L17 20C18 12.5 15 8 11.5 8S5 12.5 6 20Z'),
    path('M17.3 7.9C15.8 5.3 16.3 3.3 18.3 3.5S19.7 6.5 17.3 7.9C19.5 6.5 21.3 7.2 21 9.2S18.5 9.9 17.3 7.9Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  beret: P(3, ['bounce'], lift(ALL, [12.25, 19], 1)),
  'boater-hat': P(3, ['bounce'], lift(ALL, [12, 18], 1)),
  'bowler-hat': P(3, ['swing'], swing(ALL, [12, 18.5], 5)),
  'cloche-hat': P(4, ['bounce'], lift(ALL, [12, 19], 1)),
  'cowboy-hat': P(3, ['swing'], swing(ALL, [12, 18.5], 5)),
  'newsboy-cap': P(4, ['bounce'], lift(ALL, [12.17, 19.13], 1)),
  balaclava: P(5, ['pop'], pop([1, 2, 3], [12, 11], 0.1)),
  headband: P(2, ['swing'], swing(ALL, [12.12, 20.5], 5)),
}
