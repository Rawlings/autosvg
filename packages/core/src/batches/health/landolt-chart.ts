// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'landolt-chart': 'health',
  'pupil-ruler': 'health',
}

export const recipes: Record<string, Recipe> = {
  'landolt-chart': (p) => [
    rect(3, 2.5, 18, 19, R(2.5, p, 9)),
    path('M15 7C14.4 6.1 13.3 5.5 12 5.5C10.1 5.5 8.8 6.7 8.8 8.5S10.1 11.5 12 11.5C13.3 11.5 14.4 10.9 15 10'),
    path('M10 15.1C8.1 15 7 16 7 17.2S8 19.2 9.2 19.2S11.5 18.4 11.5 17.2C11.5 16.2 10.9 15.4 9.5 15'),
    path('M14.5 16C14.8 15.4 15.7 15 16.7 15C18 15 19 15.9 19 17.1S18 19.2 16.7 19.2C15.7 19.2 14.8 18.6 14.5 17.9'),
  ],
  'pupil-ruler': (p) => [
    round(7, 7, 3.5, p),
    round(17, 7, 3.5, p),
    dot(7, 7),
    dot(17, 7),
    rect(2.5, 14.5, 19, 7, R(1.5, p, 3.5)),
    path('M7 14.5L7 17.5M12 14.5L12 17M17 14.5L17 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'landolt-chart': P(4, ['pop'], pop(1, [11.9, 8.5], 0.15)),
  'pupil-ruler': P(6, ['lift'], lift([4, 5], [12, 18], 1)),
}
