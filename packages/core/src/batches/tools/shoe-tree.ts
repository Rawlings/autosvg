// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'shoe-tree': 'tools',
  shoelace: 'tools',
  insole: 'tools',
  'shoe-brush': 'tools',
  'shoe-polish-tin': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'shoe-tree': () => [
    path('M12 8.5C15 8.5 21.5 12 21.5 17.5L12 17.5Z'),
    path('M2.5 9.5C5 9 7 10.5 7 13L7 17.5L2.5 17.5Z'),
    path('M7 14.5L12 14.5'),
    path('M3.5 9.5C3 6 6.5 6 5.68 10.12'),
  ],
  shoelace: () => [
    path('M7 20.5L17 13.5L7 8.5'),
    path('M17 20.5L7 13.5L17 8.5'),
    path('M12 6.5C8 1 2.5 6 7 8.5C9 8.5 10.5 7.5 12 6.5Z'),
    path('M12 6.5C16 1 21.5 6 17 8.5C15 8.5 13.5 7.5 12 6.5Z'),
  ],
  insole: () => [
    path(
      'M7.5 3C5 3 3 5.5 3 9C3 12 4.5 13 4.5 15.5C4 17 4 21 7 21C10 21 10.5 17.5 10.5 14.5C10.5 12.5 11 11 11 8.5C11 5.5 10 3 7.5 3Z',
    ),
    path(
      'M16.5 3C19 3 21 5.5 21 9C21 12 19.5 13 19.5 15.5C20 17 20 21 17 21C14 21 13.5 17.5 13.5 14.5C13.5 12.5 13 11 13 8.5C13 5.5 14 3 16.5 3Z',
    ),
    path('M4.5 15.5L10.5 15.5'),
    path('M13.5 15.5L19.5 15.5'),
  ],
  'shoe-brush': () => [
    path('M3 11C3 7 7 6 12 6C17 6 21 7 21 11L21 12.5L3 12.5Z'),
    path('M5 12.5L4.5 19'),
    path('M8.5 12.5L8.5 19'),
    path('M12 12.5L12 19'),
    path('M15.5 12.5L15.5 19'),
    path('M19 12.5L19.5 19'),
  ],
  'shoe-polish-tin': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 7, p),
    path('M7.5 10.5C8.5 11.5 10 11.5 10.5 10.5L12.5 12C14 12.5 16.5 12.5 16.5 14L16.5 14.5L7.5 14.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'shoe-tree': P(4, ['press'], press([1, 3], [2.5, 12.22], 0.8)),
  shoelace: P(4, ['swing'], swing(ALL, [12, 12.26], 4)),
  insole: P(4, ['lift'], lift([0, 2], [7, 21], 1)),
  'shoe-brush': P(6, ['swing'], swing(ALL, [12, 6], 8)),
  'shoe-polish-tin': P(3, ['rattle'], rattle(ALL, [12, 12], 0.8)),
}
