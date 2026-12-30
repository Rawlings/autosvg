// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'air-duct': 'industry',
  'duct-elbow': 'industry',
  'flexible-duct': 'industry',
  'air-vent-grille': 'industry',
  'ceiling-diffuser': 'industry',
  louver: 'industry',
}

export const recipes: Record<string, Recipe> = {
  'air-duct': (p) => [
    rect(2.5, 8, 19, 8, R(0.5, p, 4)),
    path('M7 6.5v11M17 6.5v11'),
    path('M10 12h4l-1.5-1.5M14 12l-1.5 1.5'),
  ],
  'duct-elbow': () => [
    path('M4.5 6L9.5 6C14.25 6 18 9.75 18 14.5L18 19.5'),
    path('M4.5 14L9 14C9.5 14 10 14.5 10 15L10 19.5'),
    path('M7 4.5L7 15.5M8.5 17L19.5 17'),
  ],
  'flexible-duct': () => [
    path(
      'M3.15 13.31C2.82 11.1 4.46 9.95 6.43 11.02C6.1 8.81 7.74 7.66 9.71 8.72C9.38 6.51 11.02 5.36 12.98 6.43C12.65 4.22 14.29 3.07 16.26 4.13',
    ),
    path(
      'M7.74 19.87C9.71 20.93 11.35 19.78 11.02 17.57C12.98 18.64 14.62 17.49 14.29 15.28C16.26 16.34 17.9 15.19 17.57 12.98C19.54 14.05 21.18 12.9 20.85 10.69',
    ),
    path('M3.15 13.31L7.74 19.87M16.26 4.13L20.85 10.69'),
    path('M6.43 11.02L11.02 17.57M9.71 8.72L14.29 15.28M12.98 6.43L17.57 12.98'),
  ],
  'air-vent-grille': (p) => [rect(2.5, 5, 19, 14, R(2.5, p, 7)), path('M7 8.5v7M10.33 8.5v7M13.67 8.5v7M17 8.5v7')],
  'ceiling-diffuser': (p) => [
    rect(3, 3, 18, 18, R(2, p, 9)),
    rect(7, 7, 10, 10, R(1, p, 5)),
    rect(10.5, 10.5, 3, 3, R(0.5, p, 1.5)),
    path('M3.59 3.59l3.7 3.7M20.41 3.59l-3.7 3.7M3.59 20.41l3.7-3.7M20.41 20.41l-3.7-3.7'),
  ],
  louver: (p) => [rect(3, 3, 18, 18, R(2, p, 9)), path('M3 8.5l18-2M3 13.5l18-2M3 18.5l18-2')],
}

export const poses: Record<string, PoseSpec> = {
  'air-duct': P(3, ['flow'], lift(2, [14, 12], 1)),
  'duct-elbow': P(3, ['flow'], lift(ALL, [19.5, 4.5], 1)),
  'flexible-duct': P(4, ['sway'], swing(ALL, [12, 12], 4)),
  'air-vent-grille': P(2, ['press'], press(ALL, [12, 12], 1)),
  'ceiling-diffuser': P(4, ['pulse'], pop(2, [12, 12], 0.2)),
  louver: P(2, ['flicker'], flicker(1, [12, 12.5])),
}
