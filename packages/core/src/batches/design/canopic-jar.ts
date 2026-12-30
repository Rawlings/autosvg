// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, ramp, rattle, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'canopic-jar': 'design',
  sarcophagus: 'design',
  'pharaoh-mask': 'design',
  scarab: 'design',
  'ankh-pendant': 'design',
  'jade-disc': 'design',
  'ming-vase': 'design',
  'african-mask': 'design',
}

export const recipes: Record<string, Recipe> = {
  'canopic-jar': () => [
    path('M7 11L17 11C17.5 15.5 16.5 18.5 15.5 21L8.5 21C7.5 18.5 6.5 15.5 7 11Z'),
    path('M8 11C7.5 9 8 7 8.5 6.5L8 2.5L11 5.5L13 5.5L16 2.5L15.5 6.5C16 7 16.5 9 16 11Z'),
    dot(10.5, 8),
    dot(13.5, 8),
    path('M10 14.5L14 14.5M10 17.5L14 17.5'),
  ],
  sarcophagus: (p) => [
    path('M8.5 2.5L15.5 2.5L19 8L16 21.5L8 21.5L5 8Z'),
    round(12, 8.5, 2.5, p),
    path('M8 12.5L12 15.5L16 12.5'),
    path('M9.5 18L14.5 18'),
  ],
  'pharaoh-mask': () => [
    path(
      'M9 3.5C11 2.5 13 2.5 15 3.5C18 5 19.5 8 20 12.5L21 18L16.5 18L15 21.5L9 21.5L7.5 18L3 18L4 12.5C4.5 8 6 5 9 3.5Z',
    ),
    path('M8 8.5L16 8.5C16 13 14.5 16 12 16S8 13 8 8.5Z'),
    path('M9.8 11L11 11M13 11L14.2 11'),
    path('M12 16L12 19.5'),
  ],
  scarab: () => [
    path('M12 8C15.5 8 17 10.5 17 14.5S15 21 12 21S7 18.5 7 14.5S8.5 8 12 8Z'),
    path('M8.77 9.1C8.5 5.3 10 3 12 3S15.5 5.3 15.23 9.1'),
    path('M12 8L12 21'),
    path('M7 12L17 12'),
    path('M7.1 12L4 9.5L4 6M16.9 12L20 9.5L20 6M7.3 17L4 19L4 21.5M16.7 17L20 19L20 21.5'),
  ],
  'ankh-pendant': (p) => [
    path('M12 12.5C9 10.5 8 9 8 7.5C8 5.5 9.8 4.5 12 4.5S16 5.5 16 7.5C16 9 15 10.5 12 12.5Z'),
    path('M6 12.5L18 12.5'),
    path('M12 12.5L12 21.5'),
    round(12, 3.5, 1, p),
  ],
  'jade-disc': (p) => [round(12, 12, 9.5, p), round(12, 12, 3, p), dot(12, 6), dot(12, 18), dot(6, 12), dot(18, 12)],
  'ming-vase': () => [
    path(
      'M10 3L14 3C13.5 5 13.5 6.5 14.5 7.5C16.5 9.5 18.5 10.5 18.5 13C18.5 16 17 18 16 21L8 21C7 18 5.5 16 5.5 13C5.5 10.5 7.5 9.5 9.5 7.5C10.5 6.5 10.5 5 10 3Z',
    ),
    path('M6.39 17L17.61 17'),
    path('M8.5 12.5C10 10.5 11 11 12 12.5S14 14.5 15.5 12.5'),
  ],
  'african-mask': () => [
    path('M12 2.5C16.5 2.5 19 5 19 9.5C19 15 15.5 21.5 12 21.5S5 15 5 9.5C5 5 7.5 2.5 12 2.5Z'),
    path('M8 10C9 8.5 11 8.5 12 10C13 8.5 15 8.5 16 10'),
    path('M12 10L12 15L10.5 15'),
    path('M10 17.8L14 17.8'),
    path('M12 2.5L12 6.5M8.5 3.2L8.5 6M15.5 3.2L15.5 6'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'canopic-jar': withStates(
    P(5, ['lid', 'open'], lift([1, 2, 3], [12, 11], 1), on([1, 2, 3], ramp(2, { x: 3, y: -0.5 }))),
    ['open'],
  ),
  sarcophagus: P(4, ['slumber'], pop(1, [12, 8.5], 0.12)),
  'pharaoh-mask': P(4, ['gaze'], swing([0, 1, 2, 3], [12, 21.5], 5)),
  scarab: P(5, ['scuttle'], rattle(ALL, [12, 12.25], 0.8)),
  'ankh-pendant': P(4, ['dangle'], swing(ALL, [12, 2.5], 8)),
  'jade-disc': P(6, ['glint'], swing([2, 3, 4, 5], [12, 12], 45)),
  'ming-vase': P(3, ['admire'], swing(ALL, [12, 21], 4)),
  'african-mask': P(5, ['dance'], swing(ALL, [12, 21.5], 7)),
}
