// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  bee: 'nature',
}

export const recipes: Record<string, Recipe> = {
  bee: () => [
    path('M12 9C15 9 16.5 11.5 16.5 14.5S14.5 21 12 21S7.5 17.5 7.5 14.5S9 9 12 9Z'),
    path('M7.7 13L16.3 13'),
    path('M8 17L16 17'),
    path('M9.38 9.85C6 11 2.5 10 2.5 7.5S6.5 4.5 12 9'),
    path('M14.62 9.85C18 11 21.5 10 21.5 7.5S17.5 4.5 12 9'),
    path('M12 9C11 6 10 4 8 3M12 9c1-3 2-5 4-6'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  bee: P(6, ['rattle'], rattle(ALL, [12, 12], 0.8)),
}
