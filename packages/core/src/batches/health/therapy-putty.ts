// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'therapy-putty': 'health',
}

export const recipes: Record<string, Recipe> = {
  'therapy-putty': () => [
    path('M4 12L20 12L20 17C20 18.7 18.7 20 17 20L7 20C5.3 20 4 18.7 4 17Z'),
    path('M6 12C4.5 8.5 8 6 10.5 8C11 3 17 3.5 16.5 8C19.5 7.5 20 10 18 12'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'therapy-putty': P(2, ['press'], press(1, [12.42, 12], 1)),
}
