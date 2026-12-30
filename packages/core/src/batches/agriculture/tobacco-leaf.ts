// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tobacco-leaf': 'agriculture',
  'flax-flower': 'agriculture',
  'canola-flower': 'agriculture',
  'tomato-vine': 'agriculture',
  'cattle-crush': 'agriculture',
}

export const recipes: Record<string, Recipe> = {
  'tobacco-leaf': () => [
    path(
      'M12 2.5C14.5 4 18.5 6.5 18.5 10.5C18.5 12 17.5 12.5 18 14C18 16.5 15 18.5 12 18.5C9 18.5 6 16.5 6 14C6.5 12.5 5.5 12 5.5 10.5C5.5 6.5 9.5 4 12 2.5Z',
    ),
    path('M12 6L12 21.5'),
    path('M12 11C13.5 10.5 14.5 9.5 15 8.5M12 11C10.5 10.5 9.5 9.5 9 8.5'),
    path('M12 15C13.5 14.5 14.5 13.5 15 12.5M12 15C10.5 14.5 9.5 13.5 9 12.5'),
  ],
  'flax-flower': (p) => [
    path(
      'M10 6.5C8.5 1.5 15.5 1.5 14 6.5C19 5 20.5 11.5 15.5 11C18.5 15 12.5 18 12 12.5C11.5 18 5.5 15 8.5 11C3.5 11.5 5 5 10 6.5Z',
    ),
    round(12, 9, 1.5, p),
    path('M12 13.89L12 21.5'),
    path('M12 20C11.5 17.5 9.5 16.5 7 16.5M12 20C12.5 17.5 14.5 16.5 17 16.5'),
  ],
  'canola-flower': (p) => [
    path(
      'M12 8C9 8 7.5 2.5 12 2.5S15 8 12 8ZM14.5 10.5C14.5 7.5 20 6 20 10.5S14.5 13.5 14.5 10.5ZM12 13C15 13 16.5 18.5 12 18.5S9 13 12 13ZM9.5 10.5C9.5 13.5 4 15 4 10.5S9.5 7.5 9.5 10.5Z',
    ),
    round(12, 10.5, 2.5, p),
    path('M12 18.5L12 21.5'),
  ],
  'tomato-vine': () => [
    path('M2.5 4.5C8 2.5 15 5.5 21.5 3.5'),
    path('M7 3.8L7 10'),
    path('M17 4.21L17 12'),
    path('M7 10C9 9 11.5 10.5 11.5 14S9.5 18.5 7 18.5S2.5 17.5 2.5 14S5 9 7 10Z'),
    path('M17 12C19 11 21.5 12.5 21.5 16S19.5 20.5 17 20.5S12.5 19.5 12.5 16S15 11 17 12Z'),
    path('M4.5 12L7 10L9.5 12'),
    path('M14.5 14L17 12L19.5 14'),
  ],
  'cattle-crush': () => [
    path('M3 3L3 21'),
    path('M21 3L21 21'),
    path('M3 4.5L21 4.5'),
    path('M9 9.5L15 9.5L14 16C14 20 10 20 10 16Z'),
    path('M9 10C6.5 10.5 5.5 9.5 5.5 8C7 7.5 8.5 8 9 9.5M15 10C17.5 10.5 18.5 9.5 18.5 8C17 7.5 15.5 8 15 9.5'),
    path('M3 15L9.85 15'),
    path('M14.15 15L21 15'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tobacco-leaf': P(4, ['swing'], swing(ALL, [12, 2.5], 6)),
  'flax-flower': P(4, ['swing'], swing(ALL, [12, 21.5], 5)),
  'canola-flower': P(3, ['swing'], swing(ALL, [12, 21.5], 5)),
  'tomato-vine': P(7, ['swing'], swing(ALL, [12, 3.5], 5)),
  'cattle-crush': P(7, ['rattle'], rattle(ALL, [12, 21], 0.8)),
}
