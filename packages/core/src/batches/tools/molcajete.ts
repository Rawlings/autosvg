// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  molcajete: 'tools',
}

export const recipes: Record<string, Recipe> = {
  molcajete: (p) => [
    path('M3 10L21 10C21 14.5 18.5 17.5 15.5 18.5L8.5 18.5C5.5 17.5 3 14.5 3 10Z'),
    path('M6.86 17.72L6 21.5'),
    path('M17.14 17.72L18 21.5'),
    path('M12 18.5L12 21.5'),
    poly(
      [
        [9.04, 7.4],
        [18.56, 1.9],
        [20.56, 5.37],
        [11.04, 10.87],
      ],
      [2, 2, 2, 2],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  molcajete: P(5, ['rattle'], rattle(4, [9.77, 6.38], 0.8)),
}
