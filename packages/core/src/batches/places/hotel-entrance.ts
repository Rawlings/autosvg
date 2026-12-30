// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, ramp, swing, withStates } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hotel-entrance': 'places',
  'revolving-door': 'places',
  'elevator-doors': 'places',
}

export const recipes: Record<string, Recipe> = {
  'hotel-entrance': () => [
    path('M9.5 3L9.5 8'),
    path('M14.5 3L14.5 8'),
    path('M9.5 5.5L14.5 5.5'),
    path('M3.5 14C4.5 11.5 6.5 10.5 12 10.5S19.5 11.5 20.5 14Z'),
    path('M7 21v-7h10v7'),
    path('M12 14L12 21'),
    path('M3 21L21 21'),
  ],
  'revolving-door': (p) => [
    rect(3.5, 2.5, 17, 3.5, R(1.5, p, 1.75)),
    path('M4.5 6L4.5 21'),
    path('M19.5 6L19.5 21'),
    path('M12 6L12 21'),
    poly(
      [
        [12, 8],
        [16.5, 9.5],
        [16.5, 19],
        [12, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [12, 8],
        [7.5, 9.5],
        [7.5, 19],
        [12, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M2.5 21L21.5 21'),
  ],
  'elevator-doors': (p) => [
    rect(4, 7.5, 16, 13.5, R(1.5, p, 6.75)),
    path('M12 7.5L12 21'),
    poly(
      [
        [6.5, 4.5],
        [8.5, 2.5],
        [10.5, 4.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [13.5, 2.5],
        [17.5, 2.5],
        [15.5, 4.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hotel-entrance': P(7, ['lift'], lift([0, 1, 2], [12, 5.5], 1)),
  'revolving-door': P(7, ['swing'], swing([4, 5], [12, 14], 8)),
  'elevator-doors': withStates(
    P(4, ['lift', 'open'], lift(2, [8.5, 3.6], 1), lift(3, [15.5, 3.4], -1), on(1, ramp(2, { a: -1 }))),
    ['open'],
    ['M8.5 7.5L8.5 21', 'M15.5 7.5L15.5 21'],
  ),
}
