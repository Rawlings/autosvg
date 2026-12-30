// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'spa-headband': 'beauty',
  'spa-robe': 'beauty',
}

export const recipes: Record<string, Recipe> = {
  'spa-headband': (p) => [
    path('M5 11.39L5 13C5 18 8 21 12 21S19 18 19 13L19 11.39'),
    rect(4, 7.5, 16, 5, R(2.5, p, 2.5)),
    path('M12 7.5C11 4 8.5 2.5 7.5 3.5S8 7.5 12 7.5C16 7.5 17.5 4.5 16.5 3.5S13 4 12 7.5Z'),
    path('M8.5 15.5C9.1 16.3 10.4 16.3 11 15.5M13 15.5C13.6 16.3 14.9 16.3 15.5 15.5'),
  ],
  'spa-robe': () => [
    path('M8.5 3L4 5.5L3 14h3.5l.5-4v11h10V10l.5 4H21l-1-8.5L15.5 3'),
    path('M8.5 3L12 11l3.5-8z'),
    path('M7 14.5L17 14.5'),
    path('M12 14.5l-1.5 4M12 14.5l1.5 4'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'spa-headband': P(4, ['bounce'], lift(ALL, [12, 21], 1)),
  'spa-robe': P(4, ['sway'], swing(ALL, [12, 3], 6)),
}
