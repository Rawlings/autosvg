// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'braces-bracket': 'health',
  'aligner-tray': 'health',
}

export const recipes: Record<string, Recipe> = {
  'braces-bracket': (p) => [
    path(
      'M12 4.5C10.5 4.5 9 3 6.8 3C4 3 3.5 5.5 3.5 8C3.5 11 5 12.5 5.5 15C6 18 6.3 21.5 8.3 21.5C10.5 21.5 10.3 16 12 16S13.5 21.5 15.7 21.5C17.7 21.5 18 18 18.5 15C19 12.5 20.5 11 20.5 8C20.5 5.5 20 3 17.2 3C15 3 13.5 4.5 12 4.5z',
    ),
    rect(9.5, 7.5, 5, 5, R(1, p, 2.5)),
    path('M2.5 10L9.5 10'),
    path('M14.5 10L21.5 10'),
  ],
  'aligner-tray': () => [
    path(
      'M2.5 8C2.8 5.5 6 5.5 7.25 8C8.5 5.5 10.75 5.5 12 8C13.25 5.5 15.5 5.5 16.75 8C18 5.5 21.2 5.5 21.5 8C21.8 15 17 18.5 12 18.5S2.2 15 2.5 8z',
    ),
    path('M7.25 8L7.75 12.5'),
    path('M12 8L12 13.5'),
    path('M16.75 8L16.25 12.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'braces-bracket': P(4, ['pop'], pop(1, [12, 10], 0.2)),
  'aligner-tray': P(4, ['pop'], pop(ALL, [12, 12.31], 0.08)),
}
