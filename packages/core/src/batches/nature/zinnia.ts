// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  zinnia: 'nature',
  'cosmos-flower': 'nature',
  camellia: 'nature',
}

export const recipes: Record<string, Recipe> = {
  zinnia: () => [
    path(
      'M12 14C10 14 8 13 7.5 12C4 14 1.5 11 4 9.5C2 6.5 5 5 7 6.5C7 3 10.5 2.5 12 5C13.5 2.5 17 3 17 6.5C19 5 22 6.5 20 9.5C22.5 11 20 14 16.5 12C16 13 14 14 12 14Z',
    ),
    path('M7.5 12C7.5 6 16.5 6 16.5 12'),
    path('M12 14L12 21.5'),
    path('M12 19C11 16.5 9 15.5 6 16C6.5 18.5 9 19.5 12 19ZM12 19C13 16.5 15 15.5 18 16C17.5 18.5 15 19.5 12 19Z'),
  ],
  'cosmos-flower': (p) => [
    path(
      'M12 10C9.5 8 8.5 5 9 3L10.5 4L12 2.5L13.5 4L15 3C15.5 5 14.5 8 12 10ZM14 12C16 9.5 19 8.5 21 9L20 10.5L21.5 12L20 13.5L21 15C19 15.5 16 14.5 14 12ZM12 14C14.5 16 15.5 19 15 21L13.5 20L12 21.5L10.5 20L9 21C8.5 19 9.5 16 12 14ZM10 12C8 14.5 5 15.5 3 15L4 13.5L2.5 12L4 10.5L3 9C5 8.5 8 9.5 10 12Z',
    ),
    round(12, 12, 2, p),
  ],
  camellia: () => [
    path(
      'M12 4C14.5 4 16 5.5 16 7C18.5 6.5 20.5 9.5 19 12C21 14 19.5 17.5 16.5 17C16.5 20 12.5 21 12 18.5C11.5 21 7.5 20 7.5 17C4.5 17.5 3 14 5 12C3.5 9.5 5.5 6.5 8 7C8 5.5 9.5 4 12 4Z',
    ),
    path('M9 12C9 8 15 8 15 12S9 16 9 12Z'),
    dot(12, 11.5),
    dot(11, 13.5),
    dot(13, 13.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  zinnia: P(4, ['swing'], swing(ALL, [12, 21.5], 5)),
  'cosmos-flower': P(2, ['pop'], pop(ALL, [12, 12], 0.1)),
  camellia: P(5, ['pop'], pop(ALL, [12, 11.96], 0.1)),
}
