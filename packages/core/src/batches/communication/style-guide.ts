// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'style-guide': 'communication',
  'color-fan-deck': 'communication',
  'sticker-peel': 'communication',
  'tote-merch': 'communication',
  'printed-mug': 'communication',
  'printed-shirt': 'communication',
}

export const recipes: Record<string, Recipe> = {
  'style-guide': (p) => [
    rect(4, 2.5, 16, 19, R(2.5, p, 8)),
    path('M7.5 2.5L7.5 21.5'),
    path('M10.5 12L13.8 6L17 12M11.7 9.8L15.9 9.8'),
    round(12, 17, 1.5, p),
    round(16, 17, 1.5, p),
  ],
  'color-fan-deck': (p) => [
    rect(3, 3, 6, 18, R(2, p, 3)),
    pline(
      [
        [9, 9],
        [13.5, 4.5],
        [18, 9],
        [9, 18],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    pline(
      [
        [14.5, 12.5],
        [21, 14.5],
        [21, 21],
        [7, 21],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M3 9L9 9'),
    dot(6, 17.5),
  ],
  'sticker-peel': () => [
    path('M12 3c-5 0-9 4-9 9s4 9 9 9 9-4 9-9'),
    path('M12 3C12 8.5 15.5 12 21 12'),
    path('M12 3c5 0 9 4 9 9'),
    path('M11 8.5L12.3 11.2L15.2 11.6L13.1 13.6L13.6 16.5L11 15.1L8.4 16.5L8.9 13.6L6.8 11.6L9.7 11.2Z'),
  ],
  'tote-merch': (p) => [
    poly(
      [
        [4.5, 8.5],
        [19.5, 8.5],
        [18.5, 21],
        [5.5, 21],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M8.5 11.5L8.5 7C8.5 4.5 10 3 12 3S15.5 4.5 15.5 7L15.5 11.5'),
    path('M12 13L13 15L15.2 15.3L13.6 16.8L14 19L12 18L10 19L10.4 16.8L8.8 15.3L11 15Z'),
  ],
  'printed-mug': (p) => [
    rect(3.5, 4.5, 13, 16, R(3, p, 6.5)),
    path('M16.5 8.5L18 8.5C22 8.5 22 16 18 16L16.5 16'),
    path('M10 16S6.5 13.8 6.5 11.3C6.5 9.1 9.2 8.7 10 10.7C10.8 8.7 13.5 9.1 13.5 11.3C13.5 13.8 10 16 10 16Z'),
  ],
  'printed-shirt': (p) => [
    poly(
      [
        [8.5, 3],
        [3, 6],
        [4.5, 10.5],
        [7, 9.5],
        [7, 21],
        [17, 21],
        [17, 9.5],
        [19.5, 10.5],
        [21, 6],
        [15.5, 3],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M8.5 3C9 6 15 6 15.5 3'),
    path('M12 9.5L13 11.8L15.3 12L13.6 13.6L14 16L12 14.8L10 16L10.4 13.6L8.7 12L11 11.8Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'style-guide': P(5, ['press'], press(ALL, [12, 21.5], 0.8)),
  'color-fan-deck': P(5, ['swing'], swing([1, 2], [6, 17.5], 5)),
  'sticker-peel': P(4, ['swing'], swing(2, [16.5, 7.5], 8)),
  'tote-merch': P(3, ['swing'], swing(ALL, [12, 3], 6)),
  'printed-mug': P(3, ['rattle'], rattle(ALL, [12.25, 20.5], 0.8)),
  'printed-shirt': P(3, ['swing'], swing(ALL, [12, 3], 6)),
}
