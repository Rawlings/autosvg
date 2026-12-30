// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bubble-tea': 'drinks',
  'iced-tea-glass': 'drinks',
  'herbal-infusion': 'drinks',
  'kombucha-jar': 'drinks',
  'juice-glass': 'drinks',
  'smoothie-cup': 'drinks',
  'lemonade-pitcher': 'drinks',
  'coconut-drink': 'drinks',
  'wheatgrass-shot': 'drinks',
  'kefir-bottle': 'drinks',
}

export const recipes: Record<string, Recipe> = {
  'bubble-tea': (p) => [
    poly(
      [
        [6, 7.5],
        [18, 7.5],
        [16, 21],
        [8, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M4.5 7.5L19.5 7.5'),
    path('M12 7.5L15.5 2.5'),
    dot(10, 18),
    dot(12, 15.5),
    dot(14, 18),
  ],
  'iced-tea-glass': (p) => [
    poly(
      [
        [5.5, 6.5],
        [18.5, 6.5],
        [16.5, 21],
        [7.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M12.93 10.57L16 2.5'),
    poly(
      [
        [9.54, 9.58],
        [13.42, 10.54],
        [12.46, 14.42],
        [8.58, 13.46],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [10.58, 15.54],
        [14.46, 14.58],
        [15.42, 18.46],
        [11.54, 19.42],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'herbal-infusion': () => [
    path('M4 9L17 9L17 14C17 17.5 14.5 20 11 20L10 20C6.5 20 4 17.5 4 14Z'),
    path('M17 10.5C19.5 10.5 21 11.5 21 13.5C21 15.5 19 17 16.43 16.7'),
    path('M7.5 16.5C7.5 13 10 11.5 13.5 11.5C13.5 15 11 16.5 7.5 16.5Z'),
    path('M8.5 3L8.5 6'),
    path('M12.5 3L12.5 6'),
  ],
  'kombucha-jar': (p) => [
    poly(
      [
        [5, 3],
        [19, 3],
        [21, 8.5],
        [17, 7],
        [7, 7],
        [3, 8.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path(
      'M7 7C5.5 8.5 5.5 9.5 5.5 11.5L5.5 18C5.5 20 6.5 21 8.5 21L15.5 21C17.5 21 18.5 20 18.5 18L18.5 11.5C18.5 9.5 18.5 8.5 17 7',
    ),
    path('M8.5 13.5C10 11.5 14 11.5 15.5 13.5C14 15.5 10 15.5 8.5 13.5Z'),
    dot(10.5, 18),
    dot(14, 17.5),
  ],
  'juice-glass': (p) => [
    poly(
      [
        [5, 8],
        [17, 8],
        [15.5, 21],
        [6.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M5.58 13L16.42 13'),
    path('M10 8A4.5 4.5 0 0 1 19 6.5Z'),
    path('M14.5 7.2L13.97 2.72'),
  ],
  'smoothie-cup': (p) => [
    poly(
      [
        [6, 10.5],
        [18, 10.5],
        [16, 21.5],
        [8, 21.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M6.5 10.5C6.5 7 9 5 12 5S17.5 7 17.5 10.5'),
    path('M4.5 10.5L19.5 10.5'),
    pline(
      [
        [12, 5],
        [13.5, 2.5],
        [17, 2.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M6.82 15C9 13.5 10.5 13.5 12 15S15 16.5 17.18 15'),
  ],
  'lemonade-pitcher': (p) => [
    poly(
      [
        [3, 3.5],
        [16, 3.5],
        [16, 21],
        [5, 21],
        [5, 7],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M16 7C18.5 7 20 8.5 20 11.5S18.5 16 16 16'),
    round(10.5, 14, 3.5, p),
    path('M10.5 10.5L10.5 17.5'),
    path('M7 14L14 14'),
  ],
  'coconut-drink': (p) => [
    path('M3.5 11L20.5 11C20.5 16.5 16.7 21 12 21S3.5 16.5 3.5 11Z'),
    pline(
      [
        [12, 11],
        [15.5, 3],
        [19, 3],
      ],
      [0, 1, 0],
      p,
    ),
    path('M4 6.5C4.5 3.5 8.5 2 10.5 4.5Z'),
    path('M7.35 5.47L9 11'),
    path('M7 15C8 17 9.5 18 11 18.2'),
  ],
  'wheatgrass-shot': (p) => [
    poly(
      [
        [7, 12.5],
        [17, 12.5],
        [15.5, 21],
        [8.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M12 12.5L12 3'),
    path('M10 12.5C10 8.5 8.5 6 5.5 4.5'),
    path('M14 12.5C14 8.5 15.5 6 18.5 4.5'),
    path('M7.7 16.5L16.3 16.5'),
  ],
  'kefir-bottle': (p) => [
    path(
      'M9.5 5.5L14.5 5.5L14.5 7C14.5 8.5 17.5 9.5 17.5 12L17.5 19A2 2 0 0 1 15.5 21L8.5 21A2 2 0 0 1 6.5 19L6.5 12C6.5 9.5 9.5 8.5 9.5 7Z',
    ),
    rect(8.5, 2.5, 7, 3, R(1, p, 1.5)),
    round(10.5, 15, 1.5, p),
    round(14, 14, 1.5, p),
    round(13, 17, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bubble-tea': P(6, ['press'], press(ALL, [12, 21], 0.9)),
  'iced-tea-glass': P(4, ['rattle'], rattle(ALL, [12, 21], 0.9)),
  'herbal-infusion': P(5, ['lift'], lift([3, 4], [10.5, 4.5], 1)),
  'kombucha-jar': P(5, ['lift'], lift([2, 3, 4], [12, 15.25], 1)),
  'juice-glass': P(4, ['swing'], swing([2, 3], [14.5, 7.2], 8)),
  'smoothie-cup': P(5, ['lift'], lift(3, [14.5, 3.75], 1)),
  'lemonade-pitcher': P(5, ['swing'], swing(ALL, [3.85, 21], -8)),
  'coconut-drink': P(5, ['swing'], swing(ALL, [12, 21], 6)),
  'wheatgrass-shot': P(5, ['swing'], swing([1, 2, 3], [12, 12.5], 6)),
  'kefir-bottle': P(5, ['rattle'], rattle(ALL, [12, 21], 0.9)),
}
