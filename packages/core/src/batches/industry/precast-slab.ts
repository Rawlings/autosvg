// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, stagger } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'precast-slab': 'industry',
  'concrete-pipe': 'industry',
  'culvert-box': 'industry',
  'manhole-ring': 'industry',
  'manhole-cover': 'industry',
  'drain-grate': 'industry',
  'kerb-stone': 'industry',
  'paving-slab': 'industry',
  'paver-block': 'industry',
  'roof-tile': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'precast-slab': (p) => [
    rect(2.5, 14.5, 14, 5.5, R(0.5, p, 2.75)),
    path('M2.65 14.65L8.5 4.5L21.5 4.5L21.5 10L16.35 19.85'),
    path('M16.35 14.65L21.5 4.5'),
    round(5.5, 17, 1, p),
    round(9.5, 17, 1, p),
    round(13.5, 17, 1, p),
  ],
  'concrete-pipe': () => [
    path('M7 4C4.5 4 2.5 7.6 2.5 12s2 8 4.5 8 4.5-3.6 4.5-8S9.5 4 7 4z'),
    path('M7 8c-.8 0-1.5 1.8-1.5 4s.7 4 1.5 4 1.5-1.8 1.5-4S7.8 8 7 8z'),
    path('M7 4h10c2.5 0 4.5 3.6 4.5 8s-2 8-4.5 8H7'),
  ],
  'culvert-box': (p) => [
    rect(2.5, 8, 13.5, 13, R(0.5, p, 6.5)),
    rect(6, 11.5, 6.5, 6, R(1, p, 3)),
    path('M2.65 8.15L7.5 3L21 3L21 16L15.85 20.85'),
    path('M15.85 8.15L21 3'),
  ],
  'manhole-ring': () => [
    path('M2.5 8c0-2.5 4.3-4.5 9.5-4.5s9.5 2 9.5 4.5-4.3 4.5-9.5 4.5S2.5 10.5 2.5 8z'),
    path('M7 8c0-1 2.2-1.8 5-1.8s5 .8 5 1.8-2.2 1.8-5 1.8S7 9 7 8z'),
    path('M2.5 8v8c0 2.5 4.3 4.5 9.5 4.5s9.5-2 9.5-4.5V8'),
  ],
  'manhole-cover': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 6, p),
    path('M10 6.4L10 17.6'),
    path('M14 6.4L14 17.6'),
    path('M6.4 10L17.6 10'),
    path('M6.4 14L17.6 14'),
  ],
  'drain-grate': (p) => [
    rect(3, 3, 18, 18, R(2.5, p, 9)),
    path('M7.5 7L7.5 17'),
    path('M12 7L12 17'),
    path('M16.5 7L16.5 17'),
  ],
  'kerb-stone': (p) => [
    poly(
      [
        [3.5, 19.5],
        [3.5, 14],
        [6, 11.5],
        [10, 11.5],
        [10, 19.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M6 11.5L17 4.5L21 4.5L21 12.5L9.85 19.35'),
    path('M9.85 11.65L21 4.5'),
  ],
  'paving-slab': () => [
    path('M12 4.5L21.5 10.5L12 16.5L2.5 10.5Z'),
    path('M2.5 10.5L2.5 13.5L12 19.5L21.5 13.5L21.5 10.5'),
    path('M12 16.5L12 19.5'),
  ],
  'paver-block': () => [
    path('M2.5 5L8 5L10 7L14 7L16 5L21.5 5L21.5 14L16 14L14 12L10 12L8 14L2.5 14Z'),
    path('M2.5 14L2.5 18.5L8 18.5L10 16.5L14 16.5L16 18.5L21.5 18.5L21.5 14'),
    path('M8 14L8 18.5M16 14L16 18.5'),
  ],
  'roof-tile': (p) => [
    pline(
      [
        [3, 18.5],
        [3, 3.5],
        [21, 3.5],
        [21, 18.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M3 7C3 10.5 9 10.5 9 7C9 10.5 15 10.5 15 7C15 10.5 21 10.5 21 7M9 3.5L9 7M15 3.5L15 7'),
    path(
      'M3 14.6C4.5 14.6 6 13.7 6 12C6 15.5 12 15.5 12 12C12 15.5 18 15.5 18 12C18 13.7 19.5 14.6 21 14.6M6 9.6L6 12M12 9.6L12 12M18 9.6L18 12',
    ),
    path('M3 18.5C3 22 9 22 9 18.5C9 22 15 22 15 18.5C15 22 21 22 21 18.5M9 14.6L9 18.5M15 14.6L15 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'precast-slab': P(6, ['lift'], lift(ALL, [12, 20], 1)),
  'concrete-pipe': P(3, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  'culvert-box': P(4, ['rattle'], rattle(ALL, [11.75, 21], 0.8)),
  'manhole-ring': P(3, ['lift'], lift(ALL, [12, 20.5], 1)),
  'manhole-cover': P(6, ['lift'], lift(ALL, [12, 21.5], 1)),
  'drain-grate': P(4, ['press'], rattle(ALL, [12, 12], 0.8)),
  'kerb-stone': P(3, ['press'], press(ALL, [12.25, 19.5], 1), lift(0, [6.75, 15.5], 0.8)),
  'paving-slab': P(3, ['lift'], lift(ALL, [12, 19.5], 1.2)),
  'paver-block': P(3, ['press'], press(ALL, [12, 18.5], 1.2)),
  'roof-tile': P(4, ['stagger'], ...stagger([1, 2, 3], { x: 0, y: 1 })),
}
