// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  speedboat: 'transport',
  yacht: 'transport',
  ferry: 'transport',
  'cruise-ship': 'transport',
  submarine: 'transport',
  tugboat: 'transport',
  'jet-ski': 'transport',
}

export const recipes: Record<string, Recipe> = {
  speedboat: (p) => [
    path('M3 10L21 10C19.5 13 17 14.5 14 14.5L4 14.5Z'),
    pline(
      [
        [8, 10],
        [10.5, 6],
        [14, 6],
        [16, 10],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M3 17.5C4.5 16.5 6 16.5 7.5 17.5S10.5 18.5 12 17.5S15 16.5 16.5 17.5S19.5 18.5 21 17.5'),
  ],
  yacht: () => [
    path('M12 3L12 15'),
    path('M12 3C16 6 18.5 10 19 15L12 15'),
    path('M9.5 7C7 9.5 5.5 12 5 15L9.5 15Z'),
    path('M3 17.5L21 17.5L18.5 21L5.5 21Z'),
  ],
  ferry: (p) => [
    path('M2.5 12.5L21.5 12.5L19 17L5 17Z'),
    pline(
      [
        [5, 12.5],
        [5, 7],
        [19, 7],
        [19, 12.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [9, 7],
        [9, 3.5],
        [15, 3.5],
        [15, 7],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M8.5 9.8L15.5 9.8'),
    path('M3 20C4.5 19 6 19 7.5 20S10.5 21 12 20S15 19 16.5 20S19.5 21 21 20'),
  ],
  'cruise-ship': (p) => [
    path('M2.5 14L21.5 14L18.5 19.5L5 19.5Z'),
    pline(
      [
        [5, 14],
        [5, 10.5],
        [17, 10.5],
        [19, 14],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [8, 10.5],
        [8, 7],
        [14, 7],
        [15.5, 10.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M10 7L10 4.5'),
  ],
  submarine: (p) => [
    rect(3, 11, 15, 8, R(4, p, 4)),
    path('M8 11L8 8.5C8 8 8.5 7.5 9 7.5L13 7.5C13.5 7.5 14 8 14 8.5L14 11'),
    pline(
      [
        [11, 7.5],
        [11, 4.5],
        [14, 4.5],
      ],
      [0, 1, 0],
      p,
    ),
    poly(
      [
        [18, 15],
        [21.5, 12],
        [21.5, 18],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    dot(8, 15),
    dot(12.5, 15),
  ],
  tugboat: (p) => [
    path('M2.5 12L7.5 13.5L21.5 13.5L19 19L6 19C4 17.5 2.5 15 2.5 12Z'),
    pline(
      [
        [8, 13.5],
        [8, 8.5],
        [15, 8.5],
        [15, 13.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [11, 8.5],
        [11, 4.5],
        [14, 4.5],
        [14, 8.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    round(9, 16, 1, p),
    round(15, 16, 1, p),
  ],
  'jet-ski': (p) => [
    path('M2.5 11.5L12.5 11.5L15 9L16 9C19 9 21 10.8 21.5 12.5C20 15 17 16 13 16L7 16C5 16 3 14 2.5 11.5Z'),
    pline(
      [
        [3.5, 11.5],
        [4.5, 8.5],
        [9.5, 8.5],
        [12.5, 11.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    pline(
      [
        [16, 9],
        [13.5, 4],
        [11, 4],
      ],
      [0, 1, 0],
      p,
    ),
    path('M2.5 19.5C4 18.5 5.5 18.5 7 19.5S10 20.5 11.5 19.5S14.5 18.5 16 19.5S19 20.5 20.5 19.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  speedboat: P(3, ['lift'], lift([0, 1], [12, 14.5], 1)),
  yacht: P(4, ['rock'], swing(ALL, [12, 21], 5)),
  ferry: P(5, ['lift'], lift([0, 1, 2, 3], [12, 17], 1)),
  'cruise-ship': P(4, ['lift'], lift(ALL, [12, 19.5], 1)),
  submarine: P(6, ['dive'], lift(ALL, [12.25, 11.75], -1)),
  tugboat: P(5, ['chug'], rattle(ALL, [12, 19], 0.8)),
  'jet-ski': P(4, ['lift'], lift([0, 1, 2], [12, 16], 1)),
}
