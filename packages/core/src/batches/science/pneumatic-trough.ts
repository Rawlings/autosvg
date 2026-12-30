// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pneumatic-trough': 'science',
  'tripod-stand': 'science',
  'wire-gauze': 'science',
  'alcohol-lamp': 'science',
  'bubbling-beaker': 'science',
  'smoking-flask': 'science',
  'benzene-ring': 'science',
  'molecular-lattice': 'science',
  'crystal-lattice': 'science',
  'ball-stick-model': 'science',
}

export const recipes: Record<string, Recipe> = {
  'pneumatic-trough': (p) => [
    pline(
      [
        [3, 11],
        [3, 21],
        [21, 21],
        [21, 11],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M8.5 17.5V6C8.5 4 10 3 12 3s3.5 1 3.5 3v11.5'),
    path('M3 13.5L8.5 13.5'),
    path('M15.5 13.5L21 13.5'),
    round(12, 14, 1.5, p),
    dot(12, 9.5),
  ],
  'tripod-stand': (p) => [
    rect(3, 4, 18, 3, R(1.5, p, 1.5)),
    path('M6 7L3.5 20.5'),
    path('M18 7L20.5 20.5'),
    path('M12 12C13.8 14 14.8 15.4 14.8 17C14.8 18.8 13.6 19.8 12 19.8S9.2 18.8 9.2 17C9.2 15.4 10.2 14 12 12Z'),
  ],
  'wire-gauze': (p) => [
    rect(3.5, 3.5, 17, 17, R(2, p, 8.5)),
    round(12, 12, 4.5, p),
    path('M3.5 8.5L8.5 3.5'),
    path('M15.5 3.5L20.5 8.5'),
    path('M3.5 15.5L8.5 20.5'),
    path('M15.5 20.5L20.5 15.5'),
  ],
  'alcohol-lamp': (p) => [
    path('M9 12C5.5 13 4 15 4 17c0 2.5 1.8 4 4 4h8c2.2 0 4-1.5 4-4 0-2-1.5-4-5-5z'),
    rect(9, 9.5, 6, 2.5, R(0.5, p, 1.25)),
    path('M12 2.5c1.3 1.5 2 2.5 2 3.5 0 1.2-.9 1.8-2 1.8s-2-.6-2-1.8c0-1 .7-2 2-3.5z'),
  ],
  'bubbling-beaker': (p) => [
    path('M4.5 9.5C5.5 9.5 6 10 6 11v8C6 20.1 6.9 21 8 21h8c1.1 0 2-.9 2-2V9.5h1.5'),
    path('M6 14.5L18 14.5'),
    round(10, 9, 2, p),
    round(14.5, 5, 2, p),
    dot(9, 3.5),
  ],
  'smoking-flask': () => [
    path('M10 10v3l-4.3 6.2C5 20 5.8 21 7 21h10c1.2 0 2-1 1.3-1.8L14 13v-3'),
    path('M10 10L14 10'),
    path('M10.5 7C9 5.5 12 4.5 10.5 2.5'),
    path('M14 7c-1.5-1.5 1.5-2.5 0-4.5'),
    path('M7.31 17L16.69 17'),
  ],
  'benzene-ring': (p) => [
    poly(
      [
        [12, 3],
        [19.8, 7.5],
        [19.8, 16.5],
        [12, 21],
        [4.2, 16.5],
        [4.2, 7.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    round(12, 12, 4.5, p),
  ],
  'molecular-lattice': (p) => [
    round(5, 5, 2, p),
    round(19, 5, 2, p),
    round(12, 12, 2.5, p),
    round(5, 19, 2, p),
    round(19, 19, 2, p),
    path('M6.4 6.4l3.8 3.8M17.6 6.4l-3.8 3.8M6.4 17.6l3.8-3.8M17.6 17.6l-3.8-3.8M7 5h10M7 19h10'),
  ],
  'crystal-lattice': () => [
    path(
      'M13.9 4.5C13.9 5.55 13.05 6.4 12 6.4C10.95 6.4 10.1 5.55 10.1 4.5C10.1 3.45 10.95 2.6 12 2.6C13.05 2.6 13.9 3.45 13.9 4.5zM20.4 8.25C20.4 9.3 19.55 10.15 18.5 10.15C17.45 10.15 16.6 9.3 16.6 8.25C16.6 7.2 17.45 6.35 18.5 6.35C19.55 6.35 20.4 7.2 20.4 8.25zM20.4 15.75C20.4 16.8 19.55 17.65 18.5 17.65C17.45 17.65 16.6 16.8 16.6 15.75C16.6 14.7 17.45 13.85 18.5 13.85C19.55 13.85 20.4 14.7 20.4 15.75zM13.9 19.5C13.9 20.55 13.05 21.4 12 21.4C10.95 21.4 10.1 20.55 10.1 19.5C10.1 18.45 10.95 17.6 12 17.6C13.05 17.6 13.9 18.45 13.9 19.5zM7.4 15.75C7.4 16.8 6.55 17.65 5.5 17.65C4.45 17.65 3.6 16.8 3.6 15.75C3.6 14.7 4.45 13.85 5.5 13.85C6.55 13.85 7.4 14.7 7.4 15.75zM7.4 8.25C7.4 9.3 6.55 10.15 5.5 10.15C4.45 10.15 3.6 9.3 3.6 8.25C3.6 7.2 4.45 6.35 5.5 6.35C6.55 6.35 7.4 7.2 7.4 8.25zM13.9 12C13.9 13.05 13.05 13.9 12 13.9C10.95 13.9 10.1 13.05 10.1 12C10.1 10.95 10.95 10.1 12 10.1C13.05 10.1 13.9 10.95 13.9 12z',
    ),
    path(
      'M13.65 5.45L16.85 7.3M18.5 10.15L18.5 13.85M16.85 16.7L13.65 18.55M10.35 18.55L7.15 16.7M5.5 13.85L5.5 10.15M7.15 7.3L10.35 5.45M10.35 11.05L7.15 9.2M13.65 11.05L16.85 9.2M12 13.9L12 17.6',
    ),
  ],
  'ball-stick-model': (p) => [
    round(11, 12, 3.5, p),
    round(19, 5.5, 2.5, p),
    round(5, 5, 2, p),
    round(14, 19.5, 2, p),
    path('M13.7 9.8L17 7.1M8.7 9.3L6.4 6.5M12.2 15.3L13.24 17.65'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pneumatic-trough': P(6, ['lift'], lift([4, 5], [12, 12.25], 1.2)),
  'tripod-stand': P(4, ['flicker'], flicker(3, [12, 19.5])),
  'wire-gauze': P(6, ['pop'], pop(1, [12, 12], 0.12)),
  'alcohol-lamp': P(3, ['flicker'], flicker(2, [12, 7.8])),
  'bubbling-beaker': P(5, ['stagger'], ...stagger([2, 3, 4], { x: 0, y: -1.2 })),
  'smoking-flask': P(5, ['lift'], lift([2, 3], [12.25, 7], 1)),
  'benzene-ring': P(2, ['pop'], pop(1, [12, 12], 0.15)),
  'molecular-lattice': P(6, ['pop'], pop(2, [12, 12], 0.15)),
  'crystal-lattice': P(2, ['pop'], pop(ALL, [12, 12], 0.1)),
  'ball-stick-model': P(5, ['swing'], swing(ALL, [11, 12], 8)),
}
