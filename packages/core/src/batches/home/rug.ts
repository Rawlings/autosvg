// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  rug: 'home',
}

export const recipes: Record<string, Recipe> = {
  rug: (p) => [
    rect(6, 4.5, 12, 15, R(1, p, 6)),
    path('M12 8L15 12L12 16L9 12Z'),
    path('M8 4.5V2.5M12 4.5V2.5M16 4.5V2.5'),
    path('M8 19.5V21.5M12 19.5V21.5M16 19.5V21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  rug: P(4, ['ripple'], lift(ALL, [12, 12], 1)),
}
