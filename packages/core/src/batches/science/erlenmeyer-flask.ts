// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'erlenmeyer-flask': 'science',
}

export const recipes: Record<string, Recipe> = {
  'erlenmeyer-flask': () => [
    path('M8 2.5L16 2.5'),
    path(
      'M9.5 2.5L9.5 8.5C9.5 9.2 9.4 9.5 9.1 10.1L4.5 18.5C3.8 19.9 4.8 21.5 6.3 21.5L17.7 21.5C19.2 21.5 20.2 19.9 19.5 18.5L14.9 10.1C14.6 9.5 14.5 9.2 14.5 8.5L14.5 2.5',
    ),
    path('M7 14C8.8 13 10.2 13 12 14S15.2 15 17 14'),
    dot(10.5, 17.5),
    dot(14, 18.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'erlenmeyer-flask': P(5, ['swing'], swing(ALL, [12, 21.5], 8)),
}
