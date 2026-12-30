// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hi-vis-jacket': 'safety',
  'back-support-belt': 'safety',
  'anti-fatigue-mat': 'safety',
  'column-guard': 'safety',
  'rack-guard': 'safety',
  'first-aid-station': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'hi-vis-jacket': () => [
    path('M8 3L4.5 5.5C5 8.5 4.5 10 4 11.5L4 21L20 21L20 11.5C19.5 10 19 8.5 19.5 5.5L16 3L12 10Z'),
    path('M12 10L12 21'),
    path('M4 16L20 16'),
  ],
  'back-support-belt': (p) => [
    rect(3, 12, 18, 8, R(2, p, 4)),
    rect(8.5, 12, 7, 8, R(1, p, 3.5)),
    path('M12 14.5L12 17.5'),
    path('M6 12C6 8 8.5 6 9 4M18 12C18 8 15.5 6 15 4'),
  ],
  'anti-fatigue-mat': (p) => [
    path('M6 3L6 16L13.5 16L13.5 14.5C13.5 12.7 10 12.5 10 10.5L10 3'),
    path('M13.5 3L13.5 10.5C13.5 12.5 19 13.2 19 15L19 16L13.5 16'),
    rect(2.5, 16, 19, 4.5, R(2, p, 2.25)),
  ],
  'column-guard': (p) => [
    path('M9 14V3M15 14V3'),
    rect(5.5, 14, 13, 7, R(2, p, 3.5)),
    path('M9 21L12 14M13.5 21L16.5 14'),
    path('M6 3L18 3'),
  ],
  'rack-guard': (p) => [
    path('M9 13V3M15 13V3'),
    dot(12, 5.5),
    dot(12, 9.5),
    pline(
      [
        [6, 21],
        [6, 13],
        [18, 13],
        [18, 21],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M9 21l3-8M13 21l3-8'),
    path('M2.5 21L21.5 21'),
  ],
  'first-aid-station': (p) => [
    rect(4, 3, 16, 13, R(2, p, 6.5)),
    path('M12 6L12 13M8.5 9.5L15.5 9.5'),
    path('M12 16L12 21'),
    path('M7 21L17 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hi-vis-jacket': P(3, ['pop'], pop(ALL, [12, 12], 0.08)),
  'back-support-belt': P(4, ['press'], press([0, 1], [12, 16], 0.9)),
  'anti-fatigue-mat': P(3, ['press'], press([0, 1], [12.5, 16], 0.9)),
  'column-guard': P(4, ['press'], press([1, 2], [12, 21], 0.9)),
  'rack-guard': P(6, ['press'], press([3, 4], [12, 21], 0.9)),
  'first-aid-station': P(4, ['pop'], pop(1, [12, 9.5], 0.15)),
}
