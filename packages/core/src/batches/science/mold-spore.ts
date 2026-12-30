// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, swing, wave } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'mold-spore': 'science',
  'pollen-grain': 'science',
  'seed-germination': 'science',
  'leaf-cross-section': 'science',
  'flower-cross-section': 'science',
  'tree-ring': 'science',
  'frog-spawn': 'science',
  tadpole: 'science',
  'fruit-fly': 'science',
}

export const recipes: Record<string, Recipe> = {
  'mold-spore': (p) => [
    path('M3 21.5C7 20 9 21.5 12 20.5S18 20 21 21.5'),
    path('M8.5 20.8C8.5 16 7.5 14 7.5 11.5'),
    path('M15.5 19.98L15.5 9'),
    round(7.5, 9, 2.5, p),
    round(15.5, 6, 3, p),
    dot(3.5, 4.5),
    dot(9.5, 3),
    dot(20.5, 11.5),
  ],
  'pollen-grain': (p) => [
    path(
      'M12 2.5L13.8 5.2L16.8 3.8L17.4 7L20.5 7.3L19.2 10.2L21.5 12L19.2 13.8L20.5 16.7L17.4 17L16.8 20.2L13.8 18.8L12 21.5L10.2 18.8L7.2 20.2L6.6 17L3.5 16.7L4.8 13.8L2.5 12L4.8 10.2L3.5 7.3L6.6 7L7.2 3.8L10.2 5.2Z',
    ),
    round(12, 12, 3, p),
    dot(12, 12),
  ],
  'seed-germination': () => [
    path('M3 15.5L21 15.5'),
    path('M12 15.5C8.5 15.5 7 16.8 7 18.5S9 21.5 12 21.5S17 20.2 17 18.5S15.5 15.5 12 15.5Z'),
    path('M12 15.5L12 8.5'),
    path('M12 10.5C12 7 9.5 5.5 6 5.5C6 9 8.5 10.5 12 10.5Z'),
    path('M12 8.5C12 5 14.5 3 18 3C18 6.5 15.5 8.5 12 8.5Z'),
  ],
  'leaf-cross-section': (p) => [
    path('M2.5 6.5L21.5 6.5L21.5 12.5L16 12.5C15.5 19.5 8.5 19.5 8 12.5L2.5 12.5Z'),
    round(12, 14, 1.5, p),
    path('M6 6.5L6 10M9.5 6.5L9.5 10M13 6.5L13 10M16.5 6.5L16.5 10'),
  ],
  'flower-cross-section': (p) => [
    path('M5.5 5.5C4.5 12 7 17 12 17S19.5 12 18.5 5.5C16 6.5 15 8.5 12 12C9 8.5 8 6.5 5.5 5.5Z'),
    path('M12 17L12 21.5'),
    round(12, 15, 1.5, p),
    path('M12 13.5L12 3.5'),
    dot(12, 3),
  ],
  'tree-ring': () => [
    path('M12 3C17.5 2.8 21.5 7 21 12.5S16.5 21.3 11.5 21S2.8 17 3 11.5S6.5 3.2 12 3Z'),
    path('M12 6.5C15.5 6.3 17.8 8.8 17.5 12S14.8 17.8 11.5 17.5S6.4 15 6.5 11.8S8.5 6.7 12 6.5Z'),
    path('M12 10C13.5 10 14.3 11 14.2 12.2S13 14.2 11.7 14S10 13 10 11.8S10.8 10 12 10Z'),
  ],
  'frog-spawn': (p) => [
    round(7, 8.5, 3.5, p),
    round(14, 8.5, 3.5, p),
    round(10.5, 14.5, 3.5, p),
    round(17.5, 14.5, 3.5, p),
    dot(7, 8.5),
    dot(14, 8.5),
    dot(10.5, 14.5),
    dot(17.5, 14.5),
  ],
  tadpole: () => [
    path(
      'M16.5 8C19.5 8 21.5 10 21.5 13S19 18 15.5 18S10 15.5 10 13C8 11 6 12.5 4.5 11S3.5 8 2.5 6.5C5 7.5 5.5 8 7 8S9 10 10.5 10C11.5 8.5 13.5 8 16.5 8Z',
    ),
    dot(17.5, 12),
  ],
  'fruit-fly': (p) => [
    round(10, 5.5, 2, p),
    round(14, 5.5, 2, p),
    path('M12 7.5C14 7.5 15 9 15 10.5L15 11.5C15 15.5 14 21.5 12 21.5S9 15.5 9 11.5L9 10.5C9 9 10 7.5 12 7.5Z'),
    path('M9 11C5 11 3 14.5 3.5 18.5C4 21.5 8 19 9.08 13.53'),
    path('M15 11C19 11 21 14.5 20.5 18.5C20 21.5 16 19 14.92 13.53'),
    path('M9.3 15L14.7 15'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'mold-spore': P(8, ['spread'], pop(3, [7.5, 11.5], 0.15), pop(4, [15.5, 9], 0.1), lift([5, 6, 7], [12, 7.25], 1)),
  'pollen-grain': P(3, ['float'], swing(ALL, [12, 12], 20)),
  'seed-germination': P(5, ['sprout'], pop([2, 3, 4], [12, 15.5], 0.12)),
  'leaf-cross-section': P(
    3,
    ['grow'],
    on(1, [12, 14], pulse(1, { t: 0, w: 0.5, s: 0.2 })),
    on(2, [11.25, 6.5], pulse(1, { t: 0.3, w: 0.6, v: 0.2 })),
  ),
  'flower-cross-section': P(5, ['open'], swing(0, [12, 17], 4), press([3, 4], [12, 13.5], 0.8)),
  'tree-ring': P(
    3,
    ['grow'],
    pop([0, 1, 2], [12.02, 12.01], 0.06),
    on(2, [12.1, 12.02], pulse(1, { t: 0.3, w: 0.5, s: 0.15 })),
  ),
  'frog-spawn': P(
    8,
    ['wobble'],
    on([0, 4], [7, 8.5], wave(1, { n: 2, y: 0.8 })),
    on([3, 7], [17.5, 14.5], pulse(1, { t: 0.3, w: 0.6, y: -0.8 })),
  ),
  tadpole: P(2, ['swim'], swing([0, 1], [21.5, 12.25], 6)),
  'fruit-fly': P(6, ['buzz'], swing(3, [9, 11], 8), swing(4, [15, 11], -8)),
}
