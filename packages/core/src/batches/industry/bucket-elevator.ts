// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bucket-elevator': 'industry',
  'vibrating-screen': 'industry',
  'industrial-mixer': 'industry',
  'reactor-vessel': 'industry',
  'industrial-oven': 'industry',
  'drying-rack': 'industry',
  kiln: 'industry',
  'shrink-tunnel': 'industry',
  'metal-shavings': 'industry',
  'mold-cavity': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'bucket-elevator': (p) => [
    round(12, 6, 4, p),
    round(12, 18, 4, p),
    path('M8 6v12M16 6v12'),
    path('M8 9H3.5l1.5 4.5h3'),
    path('M16 15h4.5L19 10.5h-3'),
  ],
  'vibrating-screen': (p) => [
    poly(
      [
        [3, 7],
        [21, 11],
        [21, 15],
        [3, 11],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [5.97, 11.66],
        [5, 13.5],
        [8, 15.5],
        [5, 17.5],
        [7, 19.5],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [18.04, 14.34],
        [17, 16],
        [20, 17.5],
        [17, 19],
        [18, 19.5],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M3 21L21 21'),
    dot(6, 4),
    dot(10.5, 5.5),
    dot(15, 4.5),
  ],
  'industrial-mixer': (p) => [
    rect(8.5, 2.5, 7, 4.5, R(1, p, 2.25)),
    path('M4 9h16v8c0 2.5-3.5 4-8 4s-8-1.5-8-4z'),
    path('M12 7L12 16'),
    path('M7.5 16h9M7.5 13.5v5M16.5 13.5v5'),
  ],
  'reactor-vessel': () => [
    path('M4.5 8C4.5 5.5 7.2 4 10.5 4S16.5 5.5 16.5 8L16.5 16C16.5 18.5 13.8 20 10.5 20S4.5 18.5 4.5 16Z'),
    path('M4.5 9L16.5 9M4.5 15L16.5 15'),
    path('M10.5 4L10.5 2M8 2L13 2'),
    path('M6 18.84L6 22M15 19L15 22'),
    path('M16.5 12L20 12'),
  ],
  'industrial-oven': (p) => [
    rect(2.5, 3.5, 19, 15, R(2, p, 7.5)),
    path('M15.5 3.5L15.5 18.5'),
    rect(5, 6.5, 8, 9, R(1, p, 4)),
    path('M7.8 13C6.8 11.7 8.8 10.3 7.8 9M10.5 13C9.5 11.7 11.5 10.3 10.5 9'),
    dot(18.5, 7.5),
    dot(18.5, 11),
    path('M5 18.5L5 21M19 18.5L19 21'),
  ],
  'drying-rack': (p) => [
    path('M5 3v15.5M19 3v15.5'),
    path('M5 5h14M5 9.5h14M5 14h14M5 18.5h14'),
    round(5, 20.5, 1.5, p),
    round(19, 20.5, 1.5, p),
  ],
  kiln: (p) => [
    path('M3 21v-7c0-5 4-8.5 9-8.5s9 3.5 9 8.5v7z'),
    path('M9 21v-4.5c0-2 1.3-3.5 3-3.5s3 1.5 3 3.5V21'),
    rect(10, 2, 4, 3.5, R(0.5, p, 1.75)),
    path('M12 16c.8 1 1.2 1.6 1.2 2.4a1.2 1.2 0 0 1-2.4 0c0-.8.4-1.4 1.2-2.4z'),
  ],
  'shrink-tunnel': (p) => [
    path('M7 16L7 6C7 4.5 8 3.5 9.5 3.5L16.5 3.5C18 3.5 19 4.5 19 6L19 16'),
    path('M11 6.5C10 7.7 12 8.8 11 10M15 6.5C14 7.7 16 8.8 15 10'),
    rect(10, 12, 6, 4, R(0.75, p, 2)),
    path('M2 16L22 16'),
    round(5, 19, 1.5, p),
    round(19, 19, 1.5, p),
  ],
  'metal-shavings': (p) => [
    path('M3 15c0-6 9-6 9-1 0 4-6 4-6 .5 0-2.5 3-2.5 3-.5'),
    path('M12 14C14 19 21 18 21 13C21 8.5 14.5 8 14.5 11.5C14.5 14.3 18 14.5 18 12.3'),
    path('M3 15c1 3 4 5 8 6'),
    poly(
      [
        [16, 3],
        [20, 4],
        [17, 6.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [6, 3.5],
        [9, 5],
        [6, 6.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  'mold-cavity': (p) => [
    rect(3, 4, 18, 17, R(2, p, 8.5)),
    path('M12 9.5c3 0 4.5 1.8 4.5 4s-1.5 4-4.5 4-4.5-1.8-4.5-4 1.5-4 4.5-4z'),
    path('M10 4l1.2 5.6M14 4l-1.2 5.6'),
    dot(6, 7),
    dot(18, 18),
    dot(6, 18),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bucket-elevator': P(5, ['lift'], lift(3, [5.75, 11.25], 1.5), lift(4, [18.25, 12.75], -1.5)),
  'vibrating-screen': P(7, ['rattle'], rattle([0, 4, 5, 6], [12, 9.13], 1)),
  'industrial-mixer': P(4, ['swing'], rattle(3, [12, 16], 1.2)),
  'reactor-vessel': P(5, ['rattle'], rattle(ALL, [12.25, 22], 0.8)),
  'industrial-oven': P(7, ['lift'], lift(3, [9.15, 11], -1)),
  'drying-rack': P(4, ['rattle'], rattle(ALL, [12, 22], 0.8)),
  kiln: P(4, ['flicker'], flicker(3, [12, 19.6])),
  'shrink-tunnel': P(6, ['lift'], rattle(2, [13, 14], 1.5), lift(1, [13, 8.25], -1)),
  'metal-shavings': P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'mold-cavity': P(6, ['press'], press(ALL, [12, 12.5], 1)),
}
