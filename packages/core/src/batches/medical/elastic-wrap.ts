// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'elastic-wrap': 'medical',
  'blood-test-kit': 'medical',
  'wound-dressing': 'medical',
  'antiseptic-bottle': 'medical',
  'alcohol-wipe': 'medical',
  'petroleum-jelly-jar': 'medical',
  'blister-plaster': 'medical',
  'support-sleeve': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'elastic-wrap': () => [
    path(
      'M7.5 2.5L7.5 12C7.5 14 4.5 15.5 4.5 18C4.5 20 6 21.5 8 21.5L17 21.5C20 21.5 20.5 18 18 16.8L14.5 15L14.5 2.5',
    ),
    path('M7.5 7.5L14.5 5'),
    path('M7.5 12L14.5 9.5'),
    path('M8.5 16L14.5 14'),
  ],
  'blood-test-kit': (p) => [
    rect(4.5, 2.5, 5.5, 3.5, R(1, p, 1.75)),
    rect(14, 2.5, 5.5, 3.5, R(1, p, 1.75)),
    path('M5.5 6L5.5 12M9 6L9 12M15 6L15 12M18.5 6L18.5 12'),
    rect(3, 12, 18, 9.5, R(2, p, 4.75)),
    path('M12 14C13.2 15.5 14 16.5 14 17.4C14 18.5 13.1 19.3 12 19.3S10 18.5 10 17.4C10 16.5 10.8 15.5 12 14Z'),
  ],
  'wound-dressing': (p) => [
    rect(2.5, 5, 19, 14, R(3, p, 7)),
    rect(7.5, 8.5, 9, 7, R(1, p, 3.5)),
    dot(5, 8.5),
    dot(19, 8.5),
    dot(5, 15.5),
    dot(19, 15.5),
  ],
  'antiseptic-bottle': (p) => [
    path('M10 6L11.2 2.5L12.8 2.5L14 6'),
    rect(8.5, 6, 7, 3, R(0.8, p, 1.5)),
    path(
      'M8.73 8.77C7 10 6 11.2 6 13L6 19.5C6 20.7 6.8 21.5 8 21.5L16 21.5C17.2 21.5 18 20.7 18 19.5L18 13C18 11.2 17 10 15.27 8.77',
    ),
    path(
      'M12 12.5C13.5 14.5 14.5 15.7 14.5 16.9C14.5 18.3 13.4 19.2 12 19.2S9.5 18.3 9.5 16.9C9.5 15.7 10.5 14.5 12 12.5Z',
    ),
  ],
  'alcohol-wipe': (p) => [
    rect(3.5, 10, 17, 11.5, R(1.5, p, 5.75)),
    path('M7.5 10L8.5 2.5L16.5 5L15.5 10'),
    path('M3.5 13L20.5 13'),
    path('M12 14.8C13 16 13.6 16.8 13.6 17.5C13.6 18.4 12.9 19 12 19S10.4 18.4 10.4 17.5C10.4 16.8 11 16 12 14.8Z'),
  ],
  'petroleum-jelly-jar': (p) => [
    rect(6, 3, 12, 4.5, R(1.5, p, 2.25)),
    path(
      'M7 7.5C5.5 8 4.5 9.2 4.5 11L4.5 18C4.5 20 6 21.5 8 21.5L16 21.5C18 21.5 19.5 20 19.5 18L19.5 11C19.5 9.2 18.5 8 17 7.5',
    ),
    rect(4.5, 11.5, 15, 6.5, 0),
    round(12, 15, 1.5, p),
  ],
  'blister-plaster': (p) => [
    poly(
      [
        [1.39, 15.54],
        [15.54, 1.39],
        [22.61, 8.46],
        [8.46, 22.61],
      ],
      [5, 5, 5, 5],
      p,
    ),
    round(12, 12, 3, p),
    dot(7.5, 16.5),
    dot(16.5, 7.5),
  ],
  'support-sleeve': (p) => [
    path('M6.5 2.5L17.5 2.5L16.5 8.5C18 10.5 18 13.5 16.5 15.5L17.5 21.5L6.5 21.5L7.5 15.5C6 13.5 6 10.5 7.5 8.5Z'),
    path('M7 5.5L17 5.5'),
    path('M7 18.5L17 18.5'),
    round(12, 12, 2.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'elastic-wrap': P(4, ['swing'], swing(ALL, [12.05, 12], 6)),
  'blood-test-kit': P(5, ['lift'], lift([0, 1, 2], [12, 7.25], 1)),
  'wound-dressing': P(6, ['pop'], pop(ALL, [12, 12], 0.1)),
  'antiseptic-bottle': P(4, ['press'], press(0, [12, 4.25], 1)),
  'alcohol-wipe': P(4, ['lift'], lift(1, [12, 10], 1.2)),
  'petroleum-jelly-jar': P(4, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'blister-plaster': P(4, ['pop'], pop(1, [12, 12], 0.15)),
  'support-sleeve': P(4, ['press'], press(1, [12, 5.5], 0.8)),
}
