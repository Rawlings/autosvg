// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  incubator: 'learning',
  constellation: 'learning',
}

export const recipes: Record<string, Recipe> = {
  incubator: (p) => [
    path('M5 15v-3c0-4.8 3-8 7-8s7 3.2 7 8v3'),
    rect(3.5, 15, 17, 5.5, R(1.5, p, 2.75)),
    path('M12 7.5C13.8 7.5 15 10.2 15 11.9S13.7 15 12 15S9 13.6 9 11.9S10.2 7.5 12 7.5Z'),
    path('M6.5 17.75L11.5 17.75'),
    dot(16.5, 18),
  ],
  constellation: () => [
    path('M5.8 14Q6.3 17 9.3 17.5Q6.3 18 5.8 21Q5.3 18 2.5 17.5Q5.3 17 5.8 14Z'),
    path('M11 3.5Q11.4 6.1 14 6.5Q11.4 6.9 11 9.5Q10.6 6.9 8 6.5Q10.6 6.1 11 3.5Z'),
    path('M18.5 11Q19 13.5 21.5 14Q19 14.5 18.5 17Q18 14.5 15.5 14Q18 13.5 18.5 11Z'),
    path('M7 13.4L9.6 10'),
    path('M13.4 8.6L16.4 11.8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  incubator: P(5, ['rattle'], rattle(2, [12, 15], 0.8)),
  constellation: P(5, ['flicker'], flicker(1, [11, 6.5])),
}
