// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, ramp, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pallet-collar': 'industry',
  'parcel-locker': 'industry',
  'mail-sorter': 'industry',
  'freight-elevator': 'industry',
  'snatch-block': 'industry',
  'pulley-block': 'industry',
  'hand-winch': 'industry',
  'electric-winch': 'industry',
  'come-along-puller': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'pallet-collar': (p) => [
    poly(
      [
        [3, 9],
        [12, 4.5],
        [21, 9],
        [12, 13.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [3, 9],
        [3, 15.5],
        [12, 20],
        [21, 15.5],
        [21, 9],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    path('M12 13.39L12 19.89'),
    path('M7.5 11.25L12 9L16.5 11.25'),
    path('M12 4.61L12 9'),
  ],
  'parcel-locker': (p) => [
    rect(3, 3, 18, 18, R(2, p, 9)),
    path('M10 3L10 21'),
    path('M3 9L10 9'),
    path('M3 15L10 15'),
    path('M10 13L21 13'),
    rect(13.5, 6, 4, 4, R(0.5, p, 2)),
  ],
  'mail-sorter': (p) => [
    rect(6, 3, 12, 8, R(1.5, p, 4)),
    path('M6.16 3.83L12 8L17.84 3.83'),
    rect(3, 14, 18, 7, R(1.5, p, 3.5)),
    path('M9 14L9 21'),
    path('M15 14L15 21'),
  ],
  'freight-elevator': (p) => [
    path('M7 5l2-2.3 2 2.3M13 2.7L15 5l2-2.3'),
    rect(3, 7.5, 18, 14, R(1.5, p, 7)),
    rect(8, 13.5, 8, 8, R(1, p, 4)),
    path('M12 13.5L12 16.5'),
  ],
  'snatch-block': (p) => [
    path('M12 7c2 0 6.5 4.5 6.5 8.5 0 3.5-2.9 6-6.5 6s-6.5-2.5-6.5-6C5.5 11.5 10 7 12 7z'),
    round(12, 15, 3, p),
    dot(12, 15),
    path('M12 7V6c1.5 0 2.5-.7 2.5-1.8S13.4 2.5 12 2.5s-2.3 .7-2.4 1.8'),
  ],
  'pulley-block': (p) => [
    path('M11 2.5L11 5'),
    round(11, 11, 6, p),
    round(11, 11, 1.5, p),
    path('M5 11L5 21M17 11L17 18'),
    rect(14.5, 18, 5, 3.5, R(1, p, 1.75)),
  ],
  'hand-winch': (p) => [
    round(10, 11, 6, p),
    round(10, 11, 2, p),
    path('M10 11L17 5'),
    path('M17 5L21 5'),
    path('M3.5 19L17 19'),
    path('M6.56 15.91L5.5 19M13.44 15.91L14.5 19'),
  ],
  'electric-winch': (p) => [
    rect(2.5, 5, 5, 10, R(1.5, p, 2.5)),
    rect(16.5, 5, 5, 10, R(1.5, p, 2.5)),
    rect(7.5, 7, 9, 6, R(0.5, p, 3)),
    path('M10.5 7L9.5 13M14.5 7L13.5 13'),
    path('M12 13L12 17C12 19.5 16 19.5 16 17'),
  ],
  'come-along-puller': (p) => [
    rect(8.5, 11, 7, 6, R(2, p, 3)),
    dot(12, 14),
    path('M11.65 13.65L17.5 5'),
    path('M8.5 14L5 14'),
    path('M15.5 14L19 14'),
    path('M5 14c-1.6 0-2.5 1-2.5 2.3s1 2.2 2.3 2.2 2.2-.8 2.2-1.8'),
    path('M19 14c1.6 0 2.5 1 2.5 2.3s-1 2.2-2.3 2.2-2.2-.8-2.2-1.8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pallet-collar': P(5, ['lift'], lift(ALL, [12, 12.25], 0.8)),
  'parcel-locker': withStates(
    P(6, ['press', 'open'], press(5, [15.5, 8], 0.9), on(5, ramp(2, { a: -1 }))),
    ['open'],
    [{ rect: [13.5, 15.5, 4, 3, 0.5] }],
  ),
  'mail-sorter': P(5, ['press'], press([0, 1], [12, 11], 1.5)),
  'freight-elevator': P(4, ['lift'], lift([2, 3], [12, 17.5], 1.2)),
  'snatch-block': P(4, ['swing'], swing(ALL, [12, 2.5], 8)),
  'pulley-block': P(5, ['swing'], swing(2, [11, 11], 30)),
  'hand-winch': P(6, ['swing'], swing([2, 3], [10, 11], 20)),
  'electric-winch': P(5, ['lift'], lift(4, [14, 13], 1.2)),
  'come-along-puller': P(7, ['swing'], swing(2, [12, 14], -20)),
}
