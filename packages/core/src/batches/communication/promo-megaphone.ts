// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, stagger } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'promo-megaphone': 'communication',
  'target-audience': 'communication',
  'conversion-funnel': 'communication',
  'magnet-attract': 'communication',
  'email-campaign': 'communication',
  newsletter: 'communication',
  'qr-poster': 'communication',
  'exhibition-booth': 'communication',
  'trade-show-counter': 'communication',
  'brand-swatches': 'communication',
}

export const recipes: Record<string, Recipe> = {
  'promo-megaphone': (p) => [
    poly(
      [
        [2.5, 8],
        [6.5, 8],
        [14, 3],
        [14, 18],
        [6.5, 13],
        [2.5, 13],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    pline(
      [
        [5.5, 13],
        [7, 20],
        [10.5, 20],
        [9.5, 15],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M17 13L21 7'),
    round(17.5, 7.5, 1, p),
    round(20.5, 12.5, 1, p),
  ],
  'target-audience': (p) => [
    round(12, 12, 7.5, p),
    path('M12 2.5L12 6M12 18L12 21.5M2.5 12L6 12M18 12L21.5 12'),
    round(12, 10, 2, p),
    path('M8 17c.5-2 2-3 4-3s3.5 1 4 3'),
  ],
  'conversion-funnel': (p) => [
    poly(
      [
        [2.5, 3],
        [21.5, 3],
        [19, 8.5],
        [5, 8.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [6.5, 11],
        [17.5, 11],
        [15.5, 15.5],
        [8.5, 15.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(9.5, 18, 5, 3.5, R(1, p, 1.75)),
  ],
  'magnet-attract': () => [
    path('M4 9L9 9L9 13C9 14.7 10.3 16 12 16S15 14.7 15 13L15 9L20 9L20 13C20 17.7 16.4 21.5 12 21.5S4 17.7 4 13Z'),
    path('M4 12.5L9 12.5'),
    path('M15 12.5L20 12.5'),
    path('M5 2.5L6.5 5.5'),
    path('M12 2.5L12 5.5'),
    path('M19 2.5L17.5 5.5'),
  ],
  'email-campaign': (p) => [
    rect(2.5, 10, 14, 10.5, R(2, p, 5.25)),
    pline(
      [
        [2.84, 10.89],
        [9.5, 15.5],
        [16.16, 10.89],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [6, 7],
        [19, 7],
        [19, 17],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [9.5, 4],
        [21.5, 4],
        [21.5, 13.5],
      ],
      [0, 2, 0],
      p,
    ),
  ],
  newsletter: (p) => [
    pline(
      [
        [6, 12.5],
        [6, 3],
        [18, 3],
        [18, 12.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    pline(
      [
        [6, 10],
        [3, 11.5],
        [3, 21],
        [21, 21],
        [21, 11.5],
        [18, 10],
      ],
      [0, 1.5, 1.5, 1.5, 1.5, 0],
      p,
    ),
    pline(
      [
        [3, 12],
        [12, 17],
        [21, 12],
      ],
      [0, 1, 0],
      p,
    ),
    path('M9 7L15 7'),
    path('M9 10.5L15 10.5'),
  ],
  'qr-poster': (p) => [
    rect(4, 2.5, 16, 19, R(2.5, p, 8)),
    path('M7.5 6L11 6L11 9.5L7.5 9.5ZM13 6L16.5 6L16.5 9.5L13 9.5ZM7.5 11.5L11 11.5L11 15L7.5 15Z'),
    dot(13.5, 12),
    dot(16.5, 12),
    dot(15, 15),
    path('M8 18.5L16 18.5'),
  ],
  'exhibition-booth': (p) => [
    pline(
      [
        [3, 21.5],
        [3, 3],
        [21, 3],
        [21, 21.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M3 8L21 8'),
    path('M8 5.5L16 5.5'),
    rect(7.5, 14, 9, 7.5, R(1, p, 3.75)),
    path('M6 14L18 14'),
  ],
  'trade-show-counter': (p) => [
    rect(7, 2.5, 10, 6.5, R(1, p, 3.25)),
    path('M12 9L12 13'),
    path('M3 13L21 13'),
    poly(
      [
        [5, 13],
        [19, 13],
        [17.5, 21.5],
        [6.5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(12, 17.5, 2, p),
  ],
  'brand-swatches': (p) => [
    rect(3, 3, 18, 18, R(3, p, 9)),
    round(12, 9, 3, p),
    path(
      'M5.75 14.5L8.55 14.5L8.55 17.3L5.75 17.3ZM10.6 14.5L13.4 14.5L13.4 17.3L10.6 17.3ZM15.45 14.5L18.25 14.5L18.25 17.3L15.45 17.3Z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'promo-megaphone': P(5, ['rattle'], rattle([0, 1], [2.5, 12.15], 1)),
  'target-audience': P(4, ['pop'], pop([2, 3], [12, 13], 0.12)),
  'conversion-funnel': P(3, ['press'], ...stagger([0, 1, 2], { x: 0, y: 1 })),
  'magnet-attract': P(6, ['lift'], ...stagger([3, 4, 5], { x: 0, y: 1.2 })),
  'email-campaign': P(4, ['lift'], lift([0, 1], [9.5, 15.25], 1)),
  newsletter: P(5, ['lift'], lift([0, 3, 4], [12, 7.75], 1.2)),
  'qr-poster': P(6, ['press'], press(ALL, [12, 21.5], 0.8)),
  'exhibition-booth': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'trade-show-counter': P(5, ['rattle'], rattle([0, 1], [12, 13], 0.8)),
  'brand-swatches': P(3, ['pop'], pop(1, [12, 9], 0.15)),
}
