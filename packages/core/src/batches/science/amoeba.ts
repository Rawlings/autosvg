// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, rattle, swing, wave } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  amoeba: 'science',
  paramecium: 'science',
  euglena: 'science',
  tardigrade: 'science',
  diatom: 'science',
  mitochondrion: 'science',
  chloroplast: 'science',
  ribosome: 'science',
  'cell-membrane': 'science',
  'yeast-budding': 'science',
}

export const recipes: Record<string, Recipe> = {
  amoeba: (p) => [
    path(
      'M11 3C13.5 2.5 14 6.5 16.5 7C19.5 7.5 22 9 21 11.5C20 14 16.5 12.5 16.5 15.5C16.5 18.5 16 21 13.5 20.5C11 20 11.5 17 9 17.5C6 18 2.5 18.5 3 15.5C3.5 13 7 13.5 7 11C7 8.5 4 7.5 5.5 5.5C7 3.5 8.5 3.5 11 3Z',
    ),
    round(11.5, 10.5, 2.5, p),
    dot(11.5, 10.5),
  ],
  paramecium: (p) => [
    poly(
      [
        [4.22, 13.41],
        [13.41, 4.22],
        [19.78, 10.59],
        [10.59, 19.78],
      ],
      [4.5, 4.5, 4.5, 4.5],
      p,
    ),
    path(
      'M7.40 10.23L5.85 8.68 M13.77 16.60L15.32 18.15 M10.23 7.40L8.68 5.85 M16.60 13.77L18.15 15.32 M14.20 6.15L14.58 3.99 M17.85 9.80L20.01 9.42 M6.15 14.20L3.99 14.58 M9.80 17.85L9.42 20.01',
    ),
    round(13.5, 10.5, 2, p),
    dot(9.5, 14.5),
  ],
  euglena: (p) => [
    path('M11.5 8.5C15.5 9.5 15 15 12.5 17.5C10.5 19.8 8 21.5 6 21.5C5 18 5 14 6.5 11.5C8 9 9.5 8 11.5 8.5Z'),
    path('M11.5 8.5C12.5 5 15.5 7.5 16 4.5S17.5 3 18.5 3.5'),
    dot(11.5, 12),
    round(9.5, 15.5, 2, p),
  ],
  tardigrade: () => [
    path(
      'M3.5 9C5.5 5 13.5 4.5 16.5 7C18 8.25 21 8.5 21 11.5S19 14.5 17.5 14.5L17.5 17.5C17.5 19.5 14.5 19.5 14.5 17.5L14.5 15L13 15L13 17.5C13 19.5 10 19.5 10 17.5L10 15L8.5 15L8.5 17.5C8.5 19.5 5.5 19.5 5.5 17.5L5.5 14.5C3 13.5 2.3 11.3 3.5 9Z',
    ),
    dot(18, 10.5),
    path('M9.5 5.59C8.5 8.5 8.5 11.5 9.5 15'),
    path('M13.5 5.71C12.5 8.5 12.5 11.5 13.5 15'),
  ],
  diatom: () => [
    path('M12 2.5C16 6 17.5 9 17.5 12S16 18 12 21.5C8 18 6.5 15 6.5 12S8 6 12 2.5Z'),
    path('M12 6L12 18'),
    dot(9.5, 9),
    dot(9.5, 12),
    dot(9.5, 15),
    dot(14.5, 9),
    dot(14.5, 12),
    dot(14.5, 15),
  ],
  mitochondrion: (p) => [
    poly(
      [
        [0.77, 11.55],
        [17.23, 2.05],
        [23.23, 12.45],
        [6.77, 21.95],
      ],
      [6, 6, 6, 6],
      p,
    ),
    path('M8.92 16.67L8.15 11.33L12.38 14.67L11.62 9.33L15.85 12.67L15.08 7.33'),
  ],
  chloroplast: () => [
    path('M12 5C18 5 21.5 8 21.5 12S18 19 12 19S2.5 16 2.5 12S6 5 12 5Z'),
    path('M6 10L9 10M6 12.5L9 12.5M6 15L9 15'),
    path('M10.5 9L13.5 9M10.5 11.5L13.5 11.5M10.5 14L13.5 14'),
    path('M15 10L18 10M15 12.5L18 12.5M15 15L18 15'),
  ],
  ribosome: () => [
    path('M6 12C4 11 5.5 6.5 8.5 7C9.5 4.8 14 4.5 15.5 7C18.5 6.5 20.5 10.5 18 12C16 13 8 13 6 12Z'),
    path('M7 18C7 16.2 9.8 16.5 12 17S17 16.2 17 18S15 21.3 12 21.3S7 20 7 18Z'),
    path('M2.5 14.8L21.5 14.8'),
    path('M15.5 7C15 4.5 17 5 17.5 4S19 3 20 3.5'),
  ],
  'cell-membrane': (p) => [
    round(5, 5, 2, p),
    round(12, 5, 2, p),
    round(19, 5, 2, p),
    round(5, 19, 2, p),
    round(12, 19, 2, p),
    round(19, 19, 2, p),
    path('M5 7v4 M12 7v4 M19 7v4'),
    path('M5 17v-4 M12 17v-4 M19 17v-4'),
  ],
  'yeast-budding': (p) => [
    path(
      'M12.5 7.5C11.8 4.8 13.8 2.8 16.5 2.8C19.2 2.8 21.2 4.8 21.2 7.5C21.2 10.2 19.2 12 16.5 11.5C17 12.2 17.3 13 17.3 14C17.3 18 14 21.3 10 21.3S2.7 18 2.7 14S6 6.7 10 6.7C10.9 6.7 11.7 7 12.5 7.5Z',
    ),
    round(9, 15, 2.5, p),
    dot(17, 7),
  ],
}

export const poses: Record<string, PoseSpec> = {
  amoeba: P(3, ['ooze'], pop(0, [12.09, 11.76], 0.06), on([1, 2], [11.5, 10.5], wave(1, { n: 1, x: 0.8 }))),
  paramecium: P(4, ['swim'], swing(ALL, [12, 12], 10)),
  euglena: P(4, ['swim'], rattle(1, [11.5, 8.5], 1)),
  tardigrade: P(4, ['crawl'], lift(ALL, [11.96, 19], 1), press(1, [18, 10.5], 0.8)),
  diatom: P(8, ['drift'], swing(ALL, [12, 12], 15)),
  mitochondrion: P(2, ['power'], pop(1, [12, 12], 0.12)),
  chloroplast: P(
    4,
    ['glow'],
    on(1, [7.5, 12.5], pulse(1, { t: 0, w: 0.5, y: -0.8 })),
    on(2, [12, 11.5], pulse(1, { t: 0.25, w: 0.5, y: -0.8 })),
    on(3, [16.5, 12.5], pulse(1, { t: 0.5, w: 0.5, y: -0.8 })),
  ),
  ribosome: P(
    4,
    ['translate'],
    on([0, 3], [12.54, 7.96], pulse(1, { t: 0, w: 0.6, y: -0.8 })),
    on(2, [12, 14.8], pulse(1, { t: 0.2, w: 0.6, x: 1 })),
  ),
  'cell-membrane': P(
    8,
    ['flow'],
    on([0, 1, 2, 6], [12, 7], wave(1, { n: 2, y: 0.8 })),
    on([3, 4, 5, 7], [12, 17], pulse(1, { t: 0.3, w: 0.6, y: -0.8 })),
  ),
  'yeast-budding': P(3, ['bud'], pop(2, [16.5, 7.5], 0.12), pop(1, [9, 15], 0.08)),
}
