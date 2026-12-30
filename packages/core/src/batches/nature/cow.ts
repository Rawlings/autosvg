// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  cow: 'nature',
}

export const recipes: Record<string, Recipe> = {
  cow: (p) => [
    path('M9 6L15 6C16.1 6 17 6.9 17 8L15.5 15L8.5 15L7 8C7 6.9 7.9 6 9 6Z'),
    rect(8, 15, 8, 5.5, R(2.5, p, 2.75)),
    path('M7.2 8.96C5.5 10 3.5 10 2.5 8.5C3.5 7 5.3 7 7 8'),
    path('M16.8 8.96C18.5 10 20.5 10 21.5 8.5C20.5 7 18.7 7 17 8'),
    path('M9 6C7.5 5.5 7 4 7.5 2.5M15 6C16.5 5.5 17 4 16.5 2.5'),
    dot(10, 10.5),
    dot(14, 10.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  cow: P(7, ['swing'], swing(ALL, [12, 11.5], 6)),
}
