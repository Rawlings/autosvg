// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'resin-mold': 'design',
  'bead-tray': 'design',
  'bead-loom': 'design',
  'latch-hook': 'design',
  'punch-needle': 'design',
  'quilling-strip': 'design',
  scrapbook: 'design',
  'craft-punch': 'design',
  'deckle-edge-scissors': 'design',
}

export const recipes: Record<string, Recipe> = {
  'resin-mold': (p) => [
    path('M12 2.5C13.8 4.8 15 6.5 15 8C15 9.65 13.65 11 12 11S9 9.65 9 8C9 6.5 10.2 4.8 12 2.5Z'),
    path('M3 14L7 14L8.5 17.5L15.5 17.5L17 14L21 14'),
    pline(
      [
        [3, 14],
        [3, 21],
        [21, 21],
        [21, 14],
      ],
      [0, 2.5, 2.5, 0],
      p,
    ),
  ],
  'bead-tray': (p) => [
    rect(3, 4.5, 18, 15, R(3, p, 7.5)),
    path('M12 4.5L12 19.5'),
    path('M12 12L21 12'),
    round(7.5, 9, 1.5, p),
    round(7.5, 15, 1.5, p),
    dot(16.5, 8),
    dot(16.5, 16),
  ],
  'bead-loom': (p) => [
    rect(2.5, 4, 3.5, 16, R(1.5, p, 1.75)),
    rect(18, 4, 3.5, 16, R(1.5, p, 1.75)),
    round(12, 7, 2.5, p),
    round(12, 12, 2.5, p),
    round(12, 17, 2.5, p),
    path('M6 7L9.5 7M14.5 7L18 7M6 12L9.5 12M14.5 12L18 12M6 17L9.5 17M14.5 17L18 17'),
  ],
  'latch-hook': (p) => [
    poly(
      [
        [9.77, 11.7],
        [13.3, 15.23],
        [6.23, 22.3],
        [2.7, 18.77],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M11.5 13.5L18.5 6.5C20 5 20.5 3.5 19.5 2.7C18.5 1.9 17 2.5 16.8 4'),
    path('M15.5 9.5L12.5 5'),
  ],
  'punch-needle': (p) => [
    rect(9.5, 5.5, 5, 9, R(2, p, 2.5)),
    path('M12 14.5L12 20.5'),
    path('M3 18.5L21 18.5'),
    path('M12 5.5C12 2.5 18 2.5 18 6.5S18.5 12.5 21.5 12.5'),
    path('M3 18.5C3 14 6.5 14 6.5 18.5C6.5 14 10 14 10 18.5'),
  ],
  'quilling-strip': () => [
    path('M21.5 20L11.5 20A8.25 8.25 0 1 1 19.75 11.75A5.75 5.75 0 0 1 8.25 11.75A3 3 0 0 1 14.25 11.75'),
  ],
  scrapbook: (p) => [
    rect(4, 3, 16, 18, R(2.5, p, 8)),
    path('M8 3L8 21'),
    poly(
      [
        [10.39, 7.58],
        [16.3, 6.54],
        [17.61, 13.92],
        [11.7, 14.96],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M11 17.5L17 17.5'),
  ],
  'craft-punch': (p) => [
    rect(6.5, 2.5, 11, 4, R(2, p, 2)),
    path('M9 6.5L9 9'),
    path('M15 6.5L15 9'),
    rect(3.5, 9, 17, 6, R(2, p, 3)),
    path('M12 16.8L13 18.7L15 19L13.5 20.3L14 21.5L12 20.8L10 21.5L10.5 20.3L9 19L11 18.7Z'),
  ],
  'deckle-edge-scissors': (p) => [
    round(6.5, 18.5, 3, p),
    round(17.5, 18.5, 3, p),
    path('M8.62 16.38L16.5 8'),
    path('M15.38 16.38L7.5 8'),
    path('M3 5.5L6 3L9 5.5L12 3L15 5.5L18 3L21 5.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'resin-mold': P(3, ['drip'], lift(0, [12, 6.75], 1)),
  'bead-tray': P(7, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'bead-loom': P(6, ['weave'], pop([2, 3, 4], [12, 12], 0.12)),
  'latch-hook': P(3, ['hook'], swing(2, [15.5, 9.5], 12)),
  'punch-needle': P(5, ['punch'], press([0, 1, 3], [15.5, 20.5], 1.2)),
  'quilling-strip': P(1, ['curl'], swing(0, [11.5, 11.75], 8)),
  scrapbook: P(4, ['flip'], pop(2, [14, 10.75], 0.12)),
  'craft-punch': P(5, ['punch'], press([0, 1, 2], [12, 2.5], 1.2)),
  'deckle-edge-scissors': P(5, ['snip'], swing([0, 3], [12, 12.75], 8), swing([1, 2], [12, 12.75], -8)),
}
