// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, stagger } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'syringe-filter': 'science',
  'petri-dish-stack': 'science',
  'slide-box': 'science',
  'freezer-box': 'science',
  'ice-tray-lab': 'science',
  'nitrogen-flask': 'science',
  'lab-stool': 'science',
  'lab-bench': 'science',
  'lab-notebook': 'science',
  'lab-goggles': 'science',
}

export const recipes: Record<string, Recipe> = {
  'syringe-filter': (p) => [
    round(12, 12, 6.5, p),
    round(12, 12, 3, p),
    path('M10.5 5.7V3h3v2.7'),
    path('M10.8 18.4V21.5h2.4v-3.1'),
  ],
  'petri-dish-stack': () => [
    path('M3 7c0-2.2 4-4 9-4s9 1.8 9 4-4 4-9 4-9-1.8-9-4z'),
    path('M3 7v2.5c0 2.2 4 4 9 4s9-1.8 9-4V7'),
    path('M3 14v3c0 2.2 4 4 9 4s9-1.8 9-4v-3'),
    dot(8.5, 7),
    dot(13, 6),
    dot(15.5, 8),
  ],
  'slide-box': (p) => [
    poly(
      [
        [4, 11.5],
        [5.5, 3.5],
        [18.5, 3.5],
        [20, 11.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(3, 11.5, 18, 9, R(2, p, 4.5)),
    path('M9 11.5L9 7.5'),
    path('M12 11.5L12 7.5'),
    path('M15 11.5L15 7.5'),
    rect(8.5, 14.5, 7, 3, R(0.5, p, 1.5)),
  ],
  'freezer-box': (p) => [
    rect(2.5, 4, 19, 5, R(1.5, p, 2.5)),
    rect(4, 9, 16, 12, R(1.5, p, 6)),
    path('M12 11.5v7 M9 13.2l6 3.6 M15 13.2l-6 3.6'),
  ],
  'ice-tray-lab': (p) => [
    poly(
      [
        [3, 11],
        [21, 11],
        [19, 21],
        [5, 21],
      ],
      [2, 2, 2, 2],
      p,
    ),
    rect(6.5, 3, 3.5, 8, R(1.5, p, 1.75)),
    rect(14, 3, 3.5, 8, R(1.5, p, 1.75)),
    path('M6.5 6L10 6'),
    path('M14 6L17.5 6'),
    path('M12 13v6 M9.4 14.5l5.2 3 M14.6 14.5l-5.2 3'),
  ],
  'nitrogen-flask': (p) => [
    rect(5.5, 11, 13, 10.5, R(3.5, p, 5.25)),
    rect(9, 8, 6, 3, R(0.5, p, 1.5)),
    path('M10 5.5c-1-.8 .8-1.5 0-2.5'),
    path('M14 5.5c-1-.8 .8-1.5 0-2.5'),
    path('M5.5 15C3 14 3.5 9 9 9'),
    path('M18.5 15c2.5-1 2-6-3.5-6'),
    path('M12 13.5v5.5 M9.7 14.9l4.6 2.7 M14.3 14.9l-4.6 2.7'),
  ],
  'lab-stool': (p) => [
    rect(5, 3, 14, 3, R(1.5, p, 1.5)),
    path('M12 6L12 16'),
    path('M7.5 12L16.5 12'),
    path('M12 16L5 19.5'),
    path('M12 16L19 19.5'),
    round(5, 20.5, 1, p),
    round(19, 20.5, 1, p),
  ],
  'lab-bench': (p) => [
    rect(2.5, 11, 19, 2.5, R(0.5, p, 1.25)),
    path('M4.5 13.5L4.5 21'),
    path('M19.5 13.5L19.5 21'),
    path('M4.5 18L19.5 18'),
    pline(
      [
        [7.5, 3],
        [7.5, 6],
        [5.5, 11],
        [11.5, 11],
        [9.5, 6],
        [9.5, 3],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    path('M15 5V11 M18 5V11'),
    path('M13.5 5L19.5 5'),
  ],
  'lab-notebook': (p) => [
    rect(5, 2.5, 14.5, 19, R(2.5, p, 7.25)),
    path('M8.5 2.5L8.5 21.5'),
    pline(
      [
        [12.75, 7.5],
        [12.75, 10.5],
        [11, 15.5],
        [17, 15.5],
        [15.25, 10.5],
        [15.25, 7.5],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M11.5 18.5L16.5 18.5'),
  ],
  'lab-goggles': (p) => [
    path(
      'M5 9.5C5 7.8 6.3 6.5 8 6.5L16 6.5C17.7 6.5 19 7.8 19 9.5L19 14.5C19 16.2 17.7 17.5 16 17.5L15.5 17.5C14 17.5 13.5 15.5 12 15.5S10 17.5 8.5 17.5L8 17.5C6.3 17.5 5 16.2 5 14.5Z',
    ),
    rect(7.5, 9, 9, 3.5, R(1.5, p, 1.75)),
    path('M2.5 11.5L5 11.5'),
    path('M19 11.5L21.5 11.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'syringe-filter': P(4, ['drip'], press(2, [12, 3], 0.8), press(3, [12, 21.5], -0.8)),
  'petri-dish-stack': P(6, ['stack'], press([0, 1, 3, 4, 5], [12, 8.25], -1)),
  'slide-box': P(6, ['file'], lift(2, [9, 11.5], 1), lift(3, [12, 11.5], 1.5), lift(4, [15, 11.5], 0.8)),
  'freezer-box': P(3, ['frost'], lift(0, [12, 6.5], 1.2), pop(2, [12, 15], 0.15)),
  'ice-tray-lab': P(6, ['chill'], lift([1, 3], [8.25, 7], 1.2), lift([2, 4], [15.75, 7], 0.8)),
  'nitrogen-flask': P(7, ['chill'], ...stagger([2, 3], { x: 0, y: -0.8 })),
  'lab-stool': P(7, ['lift'], lift(0, [12, 4.5], 1.2)),
  'lab-bench': P(7, ['bubble'], lift(4, [8.5, 11], 1)),
  'lab-notebook': P(4, ['flip'], on(2, [14, 11.5], pulse(1, { t: 0, w: 0.6, y: -1 })), pop(3, [11.5, 18.5], 0.15)),
  'lab-goggles': P(4, ['wear'], lift(ALL, [12, 12], 1)),
}
