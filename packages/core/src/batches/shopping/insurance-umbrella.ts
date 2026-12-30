// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'insurance-umbrella': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'insurance-umbrella': () => [
    path(
      'M3 12C3 7.5 7 3.5 12 3.5S21 7.5 21 12C19.5 10.5 16.5 10.5 15 12C13.5 10.5 10.5 10.5 9 12C7.5 10.5 4.5 10.5 3 12Z',
    ),
    path('M12 10.88L12 18.5C12 19.9 10.9 21 9.5 21S7 19.9 7 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'insurance-umbrella': P(2, ['swing'], swing(ALL, [12, 12.25], 8)),
}
