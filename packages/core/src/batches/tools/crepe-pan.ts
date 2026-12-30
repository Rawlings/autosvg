// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'crepe-pan': 'tools',
  cocotte: 'tools',
  mandoline: 'tools',
  'copper-pot': 'tools',
  ramekin: 'tools',
  'tart-ring': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'crepe-pan': () => [
    path('M2.5 16L16.5 16L15.5 18.5C15.2 19.3 14.5 19.5 13.7 19.5L5.3 19.5C4.5 19.5 3.8 19.3 3.5 18.5Z'),
    path('M16.5 16L21.5 13'),
    path('M3.5 10.5C3.5 7.5 7 5.5 11 5.5S16.5 6.5 16.5 8S14 9.5 11 10.5S3.5 12.5 3.5 10.5Z'),
  ],
  cocotte: () => [
    path('M4 11L20 11L20 16.5C20 19 18 20.5 15.5 20.5L8.5 20.5C6 20.5 4 19 4 16.5Z'),
    path('M4.5 11C5 8.2 8 7 12 7S19 8.2 19.5 11'),
    path('M10 7.11L10 5.5C10 4.7 10.7 4.5 12 4.5S14 4.7 14 5.5L14 7.11'),
    path('M4 13L2.5 13L2.5 15L4 15'),
    path('M20 13L21.5 13L21.5 15L20 15'),
  ],
  mandoline: (p) => [
    path('M2.5 7L3.5 4.5L21.5 13.5L20.5 16Z'),
    path('M6.1 8.8L3.5 19.5'),
    path('M19.1 15.3L20.5 19.5'),
    path('M8.82 10.16L13.7 9.6'),
    round(11, 17.5, 3, p),
  ],
  'copper-pot': () => [
    path('M2.5 8L16.5 8L16 15C15.8 17.5 14.2 19 12 19L7 19C4.8 19 3.2 17.5 3 15Z'),
    path('M16.3 10.5C18.3 10 19.3 8.5 20 6C20.5 4 22 4.5 21.5 6.2C20.7 9.7 19 12.2 16.13 13.21'),
    path('M2.79 12L16.21 12'),
    dot(13.5, 10),
    dot(5.5, 10),
  ],
  ramekin: () => [
    path('M3 6L21 6L21 8.5L3 8.5Z'),
    path('M4.5 8.5L5.5 16C5.7 17.2 6.5 18 7.7 18L16.3 18C17.5 18 18.3 17.2 18.5 16L19.5 8.5'),
    path('M8.5 11L9 15'),
    path('M12 11L12 15'),
    path('M15.5 11L15 15'),
  ],
  'tart-ring': () => [
    path('M2.5 10C2.5 7 6.8 5 12 5S21.5 7 21.5 10S17.2 15 12 15S2.5 13 2.5 10Z'),
    path('M2.5 10L2.5 14C2.5 17 6.8 19 12 19S21.5 17 21.5 14L21.5 10'),
    path('M3.85 12.67C5.5 10.5 8.5 9.5 12 9.5S18.5 10.5 20.15 12.67'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'crepe-pan': P(3, ['bounce'], lift(2, [10, 8.58], 1.5)),
  cocotte: P(5, ['rattle'], lift([1, 2], [12, 11], 1)),
  mandoline: P(5, ['bounce'], lift(4, [11, 17.5], 1.5)),
  'copper-pot': P(5, ['swing'], swing(ALL, [12.05, 11.85], 7)),
  ramekin: P(5, ['bounce'], lift(ALL, [12, 18], 1)),
  'tart-ring': P(3, ['swing'], swing(ALL, [12, 12], 8)),
}
