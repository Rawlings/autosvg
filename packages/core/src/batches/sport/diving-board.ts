// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'diving-board': 'sport',
  'diving-platform': 'sport',
  'lane-rope': 'sport',
  'pool-float': 'sport',
  kickboard: 'sport',
  wetsuit: 'sport',
  'dive-computer': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'diving-board': (p) => [
    rect(6, 6.5, 15.5, 2.5, R(1, p, 1.25)),
    path('M2.5 15.5L2.5 4L6 4L6 7.5'),
    path('M2.5 7.5L6 7.5'),
    poly(
      [
        [9, 9],
        [13, 15.5],
        [5, 15.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M2.5 19C4.1 17.7 5.6 17.7 7.25 19S10.35 20.3 12 19S15.1 17.7 16.75 19S19.85 20.3 21.5 19'),
  ],
  'diving-platform': (p) => [
    rect(4, 3, 17, 2.5, R(1, p, 1.25)),
    path('M6 5.5L6 18'),
    path('M11 5.5L11 18'),
    path('M6 9.5L11 9.5'),
    path('M6 14L11 14'),
    path('M2.5 20.5C4.1 19.2 5.6 19.2 7.25 20.5S10.35 21.8 12 20.5S15.1 19.2 16.75 20.5S19.85 21.8 21.5 20.5'),
  ],
  'lane-rope': (p) => [
    path('M2.5 12L21.5 12'),
    rect(4, 8.5, 3, 7, R(1.5, p, 1.5)),
    rect(10.5, 8.5, 3, 7, R(1.5, p, 1.5)),
    rect(17, 8.5, 3, 7, R(1.5, p, 1.5)),
    path('M2.5 4.5C4.1 3.2 5.6 3.2 7.25 4.5S10.35 5.8 12 4.5S15.1 3.2 16.75 4.5S19.85 5.8 21.5 4.5'),
    path('M2.5 19.5C4.1 18.2 5.6 18.2 7.25 19.5S10.35 20.8 12 19.5S15.1 18.2 16.75 19.5S19.85 20.8 21.5 19.5'),
  ],
  'pool-float': () => [
    path('M2.5 16C2.5 13 6.5 11 12 11S21.5 13 21.5 16S17.5 21 12 21S2.5 19 2.5 16Z'),
    path('M8 15.5C9 14 15 14 16 15.5'),
    path('M8.46 11.31C5.5 7.5 7 3 10.5 3C12.5 3 13.5 4.5 13.5 6L16 8L13.5 8.5C12.5 7 10.5 6.5 10.5 8S12.5 10 12.5 11'),
  ],
  kickboard: (p) => [
    path('M6 16.5L6 9C6 5.5 8.5 2.5 12 2.5S18 5.5 18 9L18 16.5Z'),
    rect(9.5, 6, 5, 2.5, R(1.2, p, 1.25)),
    path('M6 13L18 13'),
    path('M2.5 20.5C4.1 19.2 5.6 19.2 7.25 20.5S10.35 21.8 12 20.5S15.1 19.2 16.75 20.5S19.85 21.8 21.5 20.5'),
  ],
  wetsuit: () => [
    path(
      'M9.5 2.5L14.5 2.5L14.5 4L18 5.5L21 14.5L18.5 15.5L16.5 9.5L16.5 14.5L15.5 21.5L12.5 21.5L12 15.5L11.5 21.5L8.5 21.5L7.5 14.5L7.5 9.5L5.5 15.5L3 14.5L6 5.5L9.5 4Z',
    ),
    path('M12 4L12 11'),
  ],
  'dive-computer': (p) => [
    rect(4.5, 6, 15, 12, R(4, p, 6)),
    path('M8.5 6L8.5 3.5C8.5 3 9 2.5 9.5 2.5L14.5 2.5C15 2.5 15.5 3 15.5 3.5L15.5 6'),
    path('M8.5 18L8.5 20.5C8.5 21 9 21.5 9.5 21.5L14.5 21.5C15 21.5 15.5 21 15.5 20.5L15.5 18'),
    path('M7.5 14C9 12.7 10.5 12.7 12 14S15 15.3 16.5 14'),
    path('M9 9.5L15 9.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'diving-board': P(5, ['swing'], swing(0, [6, 7.5], 5)),
  'diving-platform': P(6, ['rattle'], rattle(5, [12, 20.5], 1)),
  'lane-rope': P(6, ['rattle'], rattle([1, 2, 3], [12, 12], 0.8)),
  'pool-float': P(3, ['swing'], swing(ALL, [12, 21], 6)),
  kickboard: P(4, ['lift'], lift([0, 1, 2], [12, 9.5], 1)),
  wetsuit: P(2, ['swing'], swing(ALL, [12, 2.5], 5)),
  'dive-computer': P(5, ['press'], press(3, [12, 14], 1)),
}
