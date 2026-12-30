// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hand-skeleton': 'medical',
  'elbow-joint': 'medical',
  'herniated-disc': 'medical',
  'external-fixator': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'hand-skeleton': (p) => [
    path('M9.5 6L9.5 10M13 3L13 9M16.5 4.5L16.5 9.5M20 8L20 11'),
    path('M10 12.5L11 16.5M13 11.5L13 16.5M16.3 12L15.4 16.5M19.6 13.5L17.5 17'),
    path('M4 11.5L6 14M7.5 15.5L9.5 18'),
    rect(10, 19, 7.5, 2.5, R(1, p, 1.25)),
  ],
  'elbow-joint': () => [
    path(
      'M5 2.5C5.3 7 5.5 8.5 4 10.5C2 13 3.5 16 6 16C7.5 16 8 15 9 15C10.5 15 12 15.5 12.5 13.5C13 11 10 10.5 10 8L10 2.5',
    ),
    path('M20.5 15C18 15 17 16 15.5 15.5C13 15 12 16.5 12 18C12 20.5 14 21.5 16 21C17.5 20.5 18.5 20 20.5 20'),
  ],
  'herniated-disc': () => [
    path('M4 2.5L15 2.5C13.8 4.3 13.8 6.2 15 8L4 8C5.2 6.2 5.2 4.3 4 2.5Z'),
    path('M4 16L15 16C13.8 17.8 13.8 19.7 15 21.5L4 21.5C5.2 19.7 5.2 17.8 4 16Z'),
    path(
      'M6 10.5L13 10.5C14 10.5 15 9.3 17.5 9.3C21.5 9.3 21.5 14.7 17.5 14.7C15 14.7 14 13.5 13 13.5L6 13.5C4 13.5 4 10.5 6 10.5Z',
    ),
  ],
  'external-fixator': (p) => [
    path('M4.5 2.5L4.5 10.5L7 9.5L8 11.5L10 10L10 2.5'),
    path('M4.5 21.5L4.5 13.5L6.5 15L8 13L10 14L10 21.5'),
    path('M10 5L17 5M10 8L17 8M10 16L17 16M10 19L17 19'),
    rect(17, 3, 3, 18, R(1.5, p, 1.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hand-skeleton': P(4, ['bounce'], lift(ALL, [12, 21.5], 1)),
  'elbow-joint': P(2, ['flex'], swing(1, [13, 18], -8)),
  'herniated-disc': P(3, ['pulse'], pop(2, [4.5, 12], 0.1)),
  'external-fixator': P(4, ['press'], press(2, [13.5, 12], 0.8)),
}
