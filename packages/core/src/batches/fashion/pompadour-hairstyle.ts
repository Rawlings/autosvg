// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pompadour-hairstyle': 'fashion',
  'buzz-cut': 'fashion',
  sideburns: 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'pompadour-hairstyle': () => [
    path('M6 12C4 8.5 5 5 9 4.5C12 1.5 19 2.5 19.5 7.5C19.8 9.5 19 11 18 12C18 10 17 8.5 16 8C13 10 9 9.5 6 12Z'),
    path('M6 12L6 14C6 18 9 21.5 12 21.5S18 18 18 14L18 12'),
  ],
  'buzz-cut': () => [
    path('M6 10.5C6 5.5 8.5 2.5 12 2.5S18 5.5 18 10.5L18 13C18 17.5 15 21.5 12 21.5S6 17.5 6 13Z'),
    path('M6 11.5C8 9.5 9.5 9 12 9S16 9.5 18 11.5'),
    path('M9 6.5L9 5.5M12 4.5L12 5.7M15 5.5L15 5.5M10.5 6.8L10.5 6.8M13.5 6.8L13.5 6.8'),
    path('M6 11.5C3 10.5 3 15.5 6 15.43M18 11.5C21 10.5 21 15.5 18 15.43'),
  ],
  sideburns: () => [
    path('M6 10C6 5 8.5 2.5 12 2.5S18 5 18 10L18 14C18 18 15 21.5 12 21.5S6 18 6 14Z'),
    path('M6.23 7.5C9 8.5 15 8.5 17.77 7.5'),
    path('M6 11L8.5 11L8.5 16L6.5 17M18 11L15.5 11L15.5 16L17.5 17'),
    path('M6 10.5C3 9.5 3 14.5 6 14.5M18 10.5C21 9.5 21 14.5 18 14.5'),
    path('M10.5 17.5L13.5 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pompadour-hairstyle': P(2, ['lift'], lift(0, [12.28, 7.41], 1)),
  'buzz-cut': P(4, ['swing'], swing(ALL, [12, 21.5], 6)),
  sideburns: P(5, ['swing'], swing(ALL, [12, 21.5], 6)),
}
