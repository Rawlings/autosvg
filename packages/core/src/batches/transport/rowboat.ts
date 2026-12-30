// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  rowboat: 'transport',
  coracle: 'transport',
  'outrigger-canoe': 'transport',
  longliner: 'transport',
  'inflatable-dinghy': 'transport',
  'outboard-motor': 'transport',
}

export const recipes: Record<string, Recipe> = {
  rowboat: () => [
    path('M2.5 10.5L21.5 10.5C20 15 17.5 17 15 17L9 17C6.5 17 4 15 2.5 10.5Z'),
    path('M6 3L15 16'),
    path('M15 16L18 17L16.5 19.5L14.5 18Z'),
    path('M2.5 20.5C4.5 19.5 5.5 19.5 7.5 20.5S10.5 21.5 12.5 20.5'),
  ],
  coracle: () => [
    path('M3.5 8.5L20.5 8.5C20.5 14.5 17 17.5 12 17.5S3.5 14.5 3.5 8.5Z'),
    path('M3.5 8.5C3.5 5 20.5 5 20.5 8.5'),
    path('M7 8.5L17 8.5'),
    path('M14 2.5L17.47 15.82'),
    path('M3 20.5C5 19.5 6 19.5 7.5 20.5S10.5 21.5 12 20.5S15 19.5 16.5 20.5S19.5 21.5 21 20.5'),
  ],
  'outrigger-canoe': (p) => [
    path('M2.5 4.5C4.5 8.5 7.5 10 12 10S19.5 8.5 21.5 4.5C17.5 6 6.5 6 2.5 4.5Z'),
    path('M8.14 9.51L11 17'),
    path('M13.99 9.89L17 17'),
    rect(6, 17, 15.5, 3.5, R(1.7, p, 1.75)),
  ],
  longliner: (p) => [
    path('M2.5 10L21.5 10L19 14.5L5 14.5Z'),
    pline(
      [
        [6, 10],
        [6, 5.5],
        [11, 5.5],
        [11, 10],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M21.5 10L21.5 17.5C21.5 19.5 19 19.5 19 17.5'),
    path('M15.5 14.5L15.5 17.5C15.5 19.5 13 19.5 13 17.5'),
    path('M9.5 14.5L9.5 17.5C9.5 19.5 7 19.5 7 17.5'),
  ],
  'inflatable-dinghy': () => [
    path('M12 2.5C17 5 19 8.5 19 13.5L19 21.5L15.5 21.5L15.5 17.5L8.5 17.5L8.5 21.5L5 21.5L5 13.5C5 8.5 7 5 12 2.5Z'),
    path('M8.5 17.5L8.5 13.5C8.5 10.5 9.5 8.5 12 7C14.5 8.5 15.5 10.5 15.5 13.5L15.5 17.5'),
    path('M8.5 13L15.5 13'),
  ],
  'outboard-motor': () => [
    path('M6 2.5L14 2.5C17 2.5 19 4.5 19 7.5L19 9.5L6 9.5Z'),
    path('M10 9.5L10 15.5'),
    path('M14 9.5L14 15.5'),
    path('M8.5 15.5L17.5 15.5L16 18L13.5 18L13.5 20.5L11 20.5L11 18L8.5 18Z'),
    path('M8.5 16.8C2.5 14.8 3 9.8 6.5 11.5C8.5 12.5 9 14.5 8.5 16.8C9 19.1 8.5 20.5 6.5 21C3 21.7 3 17.5 8.5 16.8Z'),
    path('M18.36 4.85L20.5 3.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  rowboat: P(4, ['swing'], swing([1, 2], [12, 11.25], 6)),
  coracle: P(5, ['bob'], lift([0, 1, 2, 3], [12, 10], 1)),
  'outrigger-canoe': P(4, ['bob'], lift(ALL, [12, 12.5], 1)),
  longliner: P(5, ['bob'], lift([0, 1], [12, 10], 1)),
  'inflatable-dinghy': P(3, ['bob'], lift(ALL, [12, 12], 1)),
  'outboard-motor': P(6, ['rattle'], rattle(ALL, [12.21, 2.5], 0.8)),
}
