// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tea-ceremony-set': 'health',
  'cucumber-slice': 'health',
}

export const recipes: Record<string, Recipe> = {
  'tea-ceremony-set': (p) => [
    path('M5.5 8.5L11.5 8.5C13 9.5 13.7 11 13.7 12.5C13.7 15 11.7 17 8.5 17S3.3 15 3.3 12.5C3.3 11 4 9.5 5.5 8.5Z'),
    path('M3.5 13.5C2 12.5 3 10 1.8 8'),
    path('M13.5 11C16.7 10 16.7 15 13.1 14.8'),
    path('M6.3 8.5C6.5 5.7 10.5 5.7 10.7 8.5M8.5 6.3L8.5 4.5'),
    path('M17.5 13L22 13L22 14C22 18 17.5 18 17.5 14Z'),
    rect(2.5, 17, 19.5, 3, R(1, p, 1.5)),
    path('M7.5 17L7.5 20M12 17L12 20M16.5 17L16.5 20'),
  ],
  'cucumber-slice': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 7, p),
    path('M12 12L12 8.5M12 12L9 13.8M12 12L15 13.8'),
    path(
      'M15 7.8C15.9 8.2 16.4 9.6 15.5 10.2S14 9.9 15 7.8ZM9 7.8C8.1 8.2 7.6 9.6 8.5 10.2S10 9.9 9 7.8ZM12 17.5C11.2 16.9 11 15.3 12 15.3S12.8 16.9 12 17.5Z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tea-ceremony-set': P(7, ['steam'], lift(3, [8.5, 8.5], 1)),
  'cucumber-slice': P(4, ['spin'], swing(ALL, [12, 12], 20)),
}
