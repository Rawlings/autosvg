// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  cazuela: 'tools',
  'ham-holder': 'tools',
  'carving-knife': 'tools',
  'olive-pick': 'tools',
  wineskin: 'tools',
}

export const recipes: Record<string, Recipe> = {
  cazuela: () => [
    path('M4.5 12L19.5 12C19 17 16.5 20 14 20L10 20C7.5 20 5 17 4.5 12Z'),
    path('M5.08 14.94C2 15 1.8 12 4.5 12'),
    path('M18.92 14.94C22 15 22.2 12 19.5 12'),
    path('M7.5 12C7.5 9.5 11.5 9.5 11.5 12M12.5 12C12.5 9.5 16.5 9.5 16.5 12'),
    path('M9 7C8 5.8 10 5.2 9 4M15 7C14 5.8 16 5.2 15 4'),
  ],
  'ham-holder': () => [
    path('M2.5 18.5L21.5 18.5'),
    path('M6 18.5L6 9.5'),
    path('M18 18.5L18 13'),
    path('M4 6C4 8 5 9.5 6 9.5S8 8 8 6'),
    path('M6 9.5L18 13'),
  ],
  'carving-knife': () => [
    path('M2.5 20C8 17 12 12.5 14 8.5L18 12.5C15 17.5 9.5 21 2.5 20Z'),
    path('M15 7.5L18 4.5C19.5 3 22.5 6 21 7.5L18 10.5'),
    path('M13 7.5L19 13.5'),
    dot(18, 7.5),
  ],
  'olive-pick': (p) => [
    path('M3.5 20.5L8 16'),
    round(10.5, 13.5, 3.5, p),
    round(15.5, 8.5, 3.5, p),
    path('M18 6L21 3'),
    round(10.5, 13.5, 1, p),
  ],
  wineskin: () => [
    path('M14.5 8C17.5 10 18.5 14.5 16.5 17.5S9.5 22 6.5 20S3.5 15 6 12.5S11.5 10 12.5 6.5Z'),
    path('M12.5 6.5L14 4L17 6L14.5 8'),
    path('M15.3 3L18.5 5'),
    path('M17 6C21.5 10 20.5 17 15.59 18.58'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  cazuela: P(5, ['flicker'], flicker(4, [12, 7])),
  'ham-holder': P(5, ['press'], press(3, [6, 9.5], 1)),
  'carving-knife': P(4, ['swing'], swing(ALL, [21.41, 4.09], 8)),
  'olive-pick': P(5, ['lift'], lift(ALL, [12.25, 11.75], 1)),
  wineskin: P(4, ['swing'], swing(ALL, [12.03, 3], 8)),
}
