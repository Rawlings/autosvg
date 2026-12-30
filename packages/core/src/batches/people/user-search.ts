// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'user-search': 'people',
  'user-settings': 'people',
  'team-group': 'people',
  handshake: 'people',
  'interview-chairs': 'people',
  'resume-document': 'people',
  'job-board': 'people',
  'hiring-sign': 'people',
  'onboarding-checklist': 'people',
}

export const recipes: Record<string, Recipe> = {
  'user-search': (p) => [
    round(10, 7.5, 3.5, p),
    path('M2.5 20.5C2.5 16.5 6 14 10 14C10.8 14 11.6 14.1 12.3 14.3'),
    round(17, 16.5, 3, p),
    path('M19.12 18.62L21.5 21'),
  ],
  'user-settings': (p) => [
    round(10, 7, 3.5, p),
    path('M3 20C3 16 6.2 13.5 10 13.5C10.8 13.5 11.5 13.6 12 13.8'),
    round(17.5, 16.5, 2.5, p),
    path(
      'M17.5 12L17.5 14M17.5 19L17.5 21M13.6 14.25L15.33 15.25M19.67 17.75L21.4 18.75M13.6 18.75L15.33 17.75M19.67 15.25L21.4 14.25',
    ),
  ],
  'team-group': (p) => [
    round(12, 7.5, 3, p),
    path('M6.5 19.5C6.5 15.5 9 13.5 12 13.5S17.5 15.5 17.5 19.5'),
    round(5, 9.5, 2, p),
    path('M2.5 17C2.5 14.5 3.5 13.2 5.5 13'),
    round(19, 9.5, 2, p),
    path('M21.5 17C21.5 14.5 20.5 13.2 18.5 13'),
  ],
  handshake: () => [
    path('M2.5 6.5L6 6.5L11 5L15.5 7L21.5 7'),
    path('M11.42 5.19L7.5 9C6.3 10.5 8.3 12.2 9.8 11L13 8.5L18.55 13.9'),
    path(
      'M2.5 14.5L5 14.5L10 18.5C11.5 19.7 13 18 12 17C13 18 15 17 14.2 15.5C15.4 16.5 17.2 15.2 16.5 13.8C17.5 14.6 19 14.1 19 13L21.5 13',
    ),
    path('M2.5 4.5L2.5 16.5'),
    path('M21.5 4.5L21.5 16.5'),
  ],
  'interview-chairs': (p) => [
    pline(
      [
        [2.5, 7],
        [4, 14.5],
        [8.52, 14.5],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [21.5, 7],
        [20, 14.5],
        [15.48, 14.5],
      ],
      [0, 1.5, 0],
      p,
    ),
    path('M5.5 14.5L4.5 21.5M8.5 14.5L9.5 21.5'),
    path('M18.5 14.5L19.5 21.5M15.5 14.5L14.5 21.5'),
    poly(
      [
        [8, 2.5],
        [16, 2.5],
        [16, 7.5],
        [12.5, 7.5],
        [10, 10],
        [10, 7.5],
        [8, 7.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'resume-document': (p) => [
    rect(4.5, 2.5, 15, 19, R(2.5, p, 7.5)),
    round(12, 8, 2.5, p),
    path('M8.5 14.5C8.5 10.5 15.5 10.5 15.5 14.5'),
    path('M8.5 18L15.5 18'),
  ],
  'job-board': (p) => [
    rect(2.5, 3.5, 19, 13.5, R(2.5, p, 6.75)),
    path('M7 17L7 21.5'),
    path('M17 17L17 21.5'),
    rect(7, 9, 10, 5, R(1, p, 2.5)),
    path('M10 9V7h4v2'),
  ],
  'hiring-sign': (p) => [
    rect(2.5, 9, 19, 12, R(2.5, p, 6)),
    path('M7 9L12 3L17 9'),
    round(8.5, 13.5, 2, p),
    path('M5.5 18C5.5 15 11.5 15 11.5 18'),
    path('M16.5 12.5L16.5 17.5'),
    path('M14 15L19 15'),
  ],
  'onboarding-checklist': (p) => [
    rect(4.5, 2.5, 15, 19, R(2.5, p, 7.5)),
    round(12, 7.5, 2, p),
    path('M8.5 13C8.5 9.5 15.5 9.5 15.5 13'),
    path('M8 17L9.5 18.5L12 15.5'),
    path('M14 17.5L16 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'user-search': P(4, ['search'], lift([2, 3], [17.75, 17.25], 1)),
  'user-settings': P(4, ['turn'], swing([2, 3], [17.5, 16.5], 30)),
  'team-group': P(6, ['gather'], lift([2, 3], [4.75, 12.25], 0.9), lift([4, 5], [19.25, 12.25], -0.9)),
  handshake: P(5, ['shake'], lift(ALL, [12, 11.71], 1)),
  'interview-chairs': P(5, ['talk'], pop(4, [8, 9.29], 0.15)),
  'resume-document': P(4, ['rise'], lift([1, 2], [12, 10], -1)),
  'job-board': P(5, ['pop'], pop([3, 4], [12, 10.5], 0.15)),
  'hiring-sign': P(6, ['swing'], swing(ALL, [12, 3], 6)),
  'onboarding-checklist': P(5, ['check'], pop(3, [10, 17], 0.2)),
}
