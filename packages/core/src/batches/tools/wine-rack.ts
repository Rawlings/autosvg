// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'wine-rack': 'tools',
  'wine-press': 'tools',
  'mash-tun': 'tools',
  fermenter: 'tools',
  'airlock-valve': 'tools',
  'barrel-tap': 'tools',
  'grape-crate': 'tools',
  'hop-cone': 'tools',
  'barley-ear': 'tools',
  'still-pot': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'wine-rack': (p) => [
    rect(3, 3, 18, 18, R(2, p, 9)),
    path('M3.6 3.6L20.4 20.4'),
    path('M20.4 3.6L3.6 20.4'),
    round(12, 7, 2, p),
    round(12, 17, 2, p),
    round(7, 12, 2, p),
    round(17, 12, 2, p),
  ],
  'wine-press': (p) => [
    path('M12 3L12 8.5'),
    path('M7 4.5L17 4.5'),
    rect(6.5, 8.5, 11, 3, R(1, p, 1.5)),
    poly(
      [
        [5, 11.5],
        [19, 11.5],
        [18, 19],
        [6, 19],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9.5 11.5L9.8 19'),
    path('M14.5 11.5L14.2 19'),
    path('M3 21.5L21 21.5'),
  ],
  'mash-tun': (p) => [
    rect(4, 8, 13.5, 11.5, R(2, p, 5.75)),
    path('M4.8 8C6 3.5 15.5 3.5 16.7 8'),
    path('M10.75 4.6L10.75 2.5'),
    pline(
      [
        [17.5, 16.5],
        [21, 16.5],
        [21, 19],
      ],
      [0, 1, 0],
      p,
    ),
    path('M6 19.5L6 21.5'),
    path('M15.5 19.5L15.5 21.5'),
    path('M4 11.5L17.5 11.5'),
  ],
  fermenter: (p) => [
    path('M6 7C6 2 18 2 18 7L18 13L13.5 18.5L10.5 18.5L6 13Z'),
    path('M6 8.5L18 8.5'),
    path('M6.5 13.5L6.5 21.5'),
    path('M17.5 13.5L17.5 21.5'),
    pline(
      [
        [12, 18.5],
        [12, 21],
        [14.5, 21],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'airlock-valve': (p) => [
    path('M8 17L8 11.5'),
    round(8, 8.5, 3, p),
    path('M8 5.5C8 2.5 12 2.5 12 5.5L12 11.5C12 14.5 16 14.5 16 11.5'),
    round(16, 8.5, 3, p),
    path('M16 5.5L16 3'),
    poly(
      [
        [5, 17],
        [11, 17],
        [10, 21.5],
        [6, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'barrel-tap': (p) => [
    path('M6 3H14C17 8 17 16 14 21H6C3 16 3 8 6 3Z'),
    path('M4.15 8L15.85 8'),
    path('M4.15 16L15.85 16'),
    pline(
      [
        [16.23, 13],
        [20.5, 13],
        [20.5, 16.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M18 13L18 10.5'),
    path('M16.2 10.5L19.5 10.5'),
  ],
  'grape-crate': (p) => [
    rect(3, 13.5, 18, 7.5, R(1.5, p, 3.75)),
    path('M3 17.25L21 17.25'),
    round(8, 7.5, 2, p),
    round(12, 7.5, 2, p),
    round(16, 7.5, 2, p),
    round(10, 11, 2, p),
    round(14, 11, 2, p),
    path('M12 5.5L13.5 2.5'),
  ],
  'hop-cone': () => [
    path('M12 5C17 6 19.5 10 18.5 13.5C17.5 17.5 14.5 20.5 12 21.5C9.5 20.5 6.5 17.5 5.5 13.5C4.5 10 7 6 12 5Z'),
    path('M5.66 9.87C8 12.5 10.5 12 12 9.5C13.5 12 16 12.5 18.34 9.87'),
    path('M6.55 16.24C9 17.5 11 17 12 14.5C13 17 15 17.5 17.45 16.24'),
    path('M12 5L12 2.5'),
  ],
  'barley-ear': () => [
    path('M12 4.5C14 6 14 8.5 12 10C10 8.5 10 6 12 4.5Z'),
    path('M12 14.5C8.5 14.5 7 12.5 7 9.5C10 9.5 12 11.5 12 14.5Z'),
    path('M12 14.5C15.5 14.5 17 12.5 17 9.5C14 9.5 12 11.5 12 14.5Z'),
    path('M12 19.5C8.5 19.5 7 17.5 7 14.5C10 14.5 12 16.5 12 19.5Z'),
    path('M12 19.5C15.5 19.5 17 17.5 17 14.5C14 14.5 12 16.5 12 19.5Z'),
    path('M12 10L12 21.5'),
    path('M12 4.5L12 2.5'),
  ],
  'still-pot': (p) => [
    round(8, 15.5, 5.5, p),
    path('M5.5 10.6C5.5 8.5 6.8 7.5 6.8 5.5L9.2 5.5C9.2 7.5 10.5 8.5 10.5 10.6'),
    path('M8 5.5C8 2 19 2 19 10'),
    rect(16.5, 10, 5, 8.5, R(1.5, p, 2.5)),
    path('M19 18.5L19 21'),
    path('M4 21.5L12 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'wine-rack': P(7, ['rattle'], rattle(ALL, [12, 21], 0.9)),
  'wine-press': P(7, ['press'], press([0, 1, 2], [12, 7.25], 0.9)),
  'mash-tun': P(7, ['rattle'], rattle(ALL, [12.5, 21.5], 0.9)),
  fermenter: P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.9)),
  'airlock-valve': P(6, ['lift'], lift([3, 4], [16, 7.25], 1)),
  'barrel-tap': P(6, ['swing'], swing([4, 5], [18, 13], 20)),
  'grape-crate': P(8, ['rattle'], rattle(ALL, [12, 21], 0.9)),
  'hop-cone': P(4, ['swing'], swing(ALL, [12, 2.5], 8)),
  'barley-ear': P(7, ['swing'], swing(ALL, [12, 21.5], 6)),
  'still-pot': P(6, ['rattle'], rattle(ALL, [12, 21.5], 0.9)),
}
