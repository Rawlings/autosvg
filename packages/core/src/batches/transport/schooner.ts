// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  schooner: 'transport',
  galleon: 'transport',
  'junk-boat': 'transport',
  dhow: 'transport',
  felucca: 'transport',
  'viking-longship': 'transport',
  steamship: 'transport',
  'ocean-liner': 'transport',
  'container-ship': 'transport',
  'paddle-steamer': 'transport',
}

export const recipes: Record<string, Recipe> = {
  schooner: () => [
    path('M8 4.5L12.5 13.5L8 13.5Z'),
    path('M15.5 2.5L21 13.5L15.5 13.5Z'),
    path('M8 13.5L8 16.5'),
    path('M15.5 13.5L15.5 16.5'),
    path('M2.5 16.5L21.5 16.5L18.5 21L6 21Z'),
    path('M8 4.5L3 14'),
  ],
  galleon: () => [
    path('M2.5 12.5L6 12.5L6 15.5L17.5 15.5L21.5 13.5C21.5 18.5 18.5 21 15 21L8 21C5 21 2.5 17.5 2.5 12.5Z'),
    path('M5 4L10.5 4C12 6.5 12 9 10.5 11.5L5 11.5C6.5 9 6.5 6.5 5 4Z'),
    path('M13.5 6L19 6C20.2 7.8 20.2 9.7 19 11.5L13.5 11.5C14.7 9.7 14.7 7.8 13.5 6Z'),
    path('M8 11.5L8 15.5'),
    path('M16 11.5L16 15.5'),
  ],
  'junk-boat': () => [
    path('M9 2.5C14.5 4 18.5 7 19.5 12.5L7 12.5C8.5 9 9 6 9 2.5Z'),
    path('M8.74 6.46L16 6'),
    path('M8.11 9.5L18.5 9.5'),
    path('M12 12.5L12 15.5'),
    path('M2.5 13L5.5 15.5L21.5 15.5L17.5 21L5.5 21Z'),
  ],
  dhow: () => [
    path('M3.5 2.5C11.5 4 18 8.5 20.5 14L8.5 14Z'),
    path('M12 14L12 16.5'),
    path('M2.5 15.5C5.5 16.5 8.5 16.5 12 16.5S18.5 16 21.5 14C20 18 17 20.5 12.5 20.5S4 19 2.5 15.5Z'),
  ],
  felucca: () => [
    path('M5.5 15L17 2.5C19.5 6.5 20 11 18.5 15Z'),
    path('M11 9L11 17'),
    path('M3 17L21 17L18.5 20.5L5.5 20.5Z'),
  ],
  'viking-longship': (p) => [
    path('M5.5 9C5.5 6.5 2.5 6.5 2.5 9C2.5 15.5 6 20.5 12 20.5S21.5 15.5 21.5 9'),
    path('M3.66 15L20.34 15'),
    rect(7.5, 4, 9, 8, R(0.5, p, 4)),
    path('M10.5 4L10.5 12M13.5 4L13.5 12'),
    path('M12 12L12 15'),
  ],
  steamship: (p) => [
    path('M2.5 14L21.5 14L19 20L5 20Z'),
    rect(7.5, 8, 3, 6, R(1, p, 1.5)),
    rect(13, 8, 3, 6, R(1, p, 1.5)),
    path('M9 5.5C9 3.5 11.5 2.5 13 3.5S16 4 17 3'),
  ],
  'ocean-liner': (p) => [
    path('M2.5 13.5L21.5 13.5L19.5 19.5L5 19.5Z'),
    pline(
      [
        [5.5, 13.5],
        [5.5, 9.5],
        [18.5, 9.5],
        [18.5, 13.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M7.5 9.5L8 5L10.5 5L11 9.5M13.5 9.5L14 5L16.5 5L17 9.5'),
    dot(8, 16.5),
    dot(12, 16.5),
    dot(16, 16.5),
  ],
  'container-ship': (p) => [
    path('M2.5 14.5L21.5 14.5L19 20L5 20Z'),
    rect(4.5, 9.5, 5, 5, R(0.5, p, 2.5)),
    rect(9.5, 9.5, 5, 5, R(0.5, p, 2.5)),
    rect(7, 4.5, 5, 5, R(0.5, p, 2.5)),
    pline(
      [
        [17, 14.5],
        [17, 6],
        [20, 6],
        [20, 14.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
  ],
  'paddle-steamer': (p) => [
    round(12, 15.5, 4.5, p),
    path('M12 11L12 20M7.5 15.5L16.5 15.5'),
    path('M7.75 14L2.5 14L4.5 19L9.17 19M16.25 14L21.5 14L19.5 19L14.83 19'),
    rect(7, 5, 3, 6, R(1, p, 1.5)),
    pline(
      [
        [10, 8],
        [17, 8],
        [17, 14],
      ],
      [0, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  schooner: P(6, ['bob'], swing(ALL, [12, 21], 4)),
  galleon: P(5, ['billow'], pop([1, 2], [12.45, 7.75], 0.08)),
  'junk-boat': P(5, ['bob'], swing(ALL, [12, 21], 4)),
  dhow: P(3, ['bob'], swing(ALL, [12, 20.5], 4)),
  felucca: P(3, ['bob'], swing(ALL, [12, 20.5], 5)),
  'viking-longship': P(5, ['row'], swing(ALL, [12, 20.5], 4)),
  steamship: P(4, ['steam'], lift(3, [13, 4.25], 1)),
  'ocean-liner': P(6, ['cruise'], rattle(ALL, [12, 19.5], 0.8)),
  'container-ship': P(5, ['cruise'], rattle(ALL, [12, 20], 0.8)),
  'paddle-steamer': P(5, ['churn'], swing(1, [12, 15.5], 40)),
}
