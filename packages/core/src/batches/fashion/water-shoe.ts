// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'water-shoe': 'fashion',
  'neoprene-hood': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'water-shoe': () => [
    path('M3 5.5L8 5.5C9 8 11.5 7.5 13 7C14.5 10 21 9 21 13L21 14L3 14Z'),
    path('M9.5 9L11 7.41'),
    path('M12 10L13.78 7.96'),
    path('M3 17.5Q5.25 15.7 7.5 17.5T12 17.5T16.5 17.5T21 17.5'),
  ],
  'neoprene-hood': () => [
    path(
      'M12 3C7.5 3 5.5 6.5 5.5 11C5.5 14.5 5.5 17 3.5 20.5L20.5 20.5C18.5 17 18.5 14.5 18.5 11C18.5 6.5 16.5 3 12 3Z',
    ),
    path('M12 7.5c-2.3 0-3.5 1.8-3.5 4.5s1.5 5 3.5 5s3.5-2.3 3.5-5s-1.2-4.5-3.5-4.5z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'water-shoe': P(4, ['lift'], lift([0, 1, 2], [12, 14], 1)),
  'neoprene-hood': P(2, ['pop'], pop(ALL, [12, 11.75], 0.1)),
}
