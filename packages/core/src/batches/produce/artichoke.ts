// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  artichoke: 'produce',
  arugula: 'produce',
  kale: 'produce',
  spinach: 'produce',
  chard: 'produce',
  romaine: 'produce',
  endive: 'produce',
}

export const recipes: Record<string, Recipe> = {
  artichoke: () => [
    path('M12 2.5C16 5.5 19.5 8.5 19.5 13.5C19.5 17.5 16 20 12 20S4.5 17.5 4.5 13.5C4.5 8.5 8 5.5 12 2.5Z'),
    path('M12 8C10 10 9 11.5 9 13.5C11 13.5 12 12.5 12 11.5C12 12.5 13 13.5 15 13.5C15 11.5 14 10 12 8Z'),
    path('M4.8 11.5C5.5 14.5 7.5 16.5 12 17C16.5 16.5 18.5 14.5 19.2 11.5'),
    path('M10 19.79L10 22.5L14 22.5L14 19.79'),
  ],
  arugula: () => [
    path(
      'M12 19C11 19 10 18 10.5 16.5C8.5 17 5.5 16.5 5 14.5C7 14 9 13 9 11.5C7 11.5 4.5 10 5 8C7 8 8.5 8.5 9.5 7.5C9 5 10 2.5 12 2.5S15 5 14.5 7.5C15.5 8.5 17 8 19 8C19.5 10 17 11.5 15 11.5C15 13 17 14 19 14.5C18.5 16.5 15.5 17 13.5 16.5C14 18 13 19 12 19Z',
    ),
    path('M12 7L12 22'),
    path('M12 11L9.5 9M12 15L15.3 12.47'),
  ],
  kale: () => [
    path(
      'M12 17C10 18.5 7.5 17.5 7.5 15.5C5 16 3 13.5 4.5 11.5C2.5 10 3.5 7 6 7C6 4.5 8.5 3 10 4.5C10.5 2 14 2 14.5 4.5C16 3 18.5 4.5 18 7C20.5 7 21.5 10 19.5 11.5C21 13.5 19 16 16.5 15.5C16.5 17.5 14 18.5 12 17Z',
    ),
    path('M12 8L12 22'),
    path('M12 12L8.5 9.5M12 14L15.5 11'),
  ],
  spinach: () => [
    path('M12 16C9 14 8 11.5 8 8.5S10 3 12 2C14 3 16 5.5 16 8.5S15 14 12 16Z'),
    path('M10.5 17C6.5 17.5 2.5 15 2 10.5C6 9.5 10 11.5 10.5 17Z'),
    path('M13.5 17C17.5 17.5 21.5 15 22 10.5C18 9.5 14 11.5 13.5 17Z'),
    path('M12 8L12 21M10.5 17L12 21M13.5 17L12 21'),
  ],
  chard: () => [
    path(
      'M10.5 15.04C6 14.5 3.5 12 4.5 9C3.5 6 6.5 3.5 9 4C10 1.5 14 1.5 15 4C17.5 3.5 20.5 6 19.5 9C20.5 12 18 14.5 13.5 15.04',
    ),
    path('M10 22L10.5 15C10.8 11.5 11.3 9 12 7C12.7 9 13.2 11.5 13.5 15L14 22Z'),
    path('M10.84 11.98L8 9.5M13 12L16 9.5'),
  ],
  romaine: () => [
    path('M12 2C15 3 17.5 6.5 17.5 12S16 21.5 12 21.5S6.5 17.5 6.5 12S9 3 12 2Z'),
    path('M8.5 20C5 18.5 3 14 3.5 7C5.5 7.5 6.5 8.5 6.7 9.4'),
    path('M15.5 20C19 18.5 21 14 20.5 7C18.5 7.5 17.5 8.5 17.3 9.4'),
    path('M12 8L12 21.5'),
    path('M12 14L9.5 11.5M12 17L14.5 14.5'),
  ],
  endive: () => [
    path('M12 2C16 5 18.5 10 18.5 15C18.5 19 15.5 21.5 12 21.5S5.5 19 5.5 15C5.5 10 8 5 12 2Z'),
    path('M8.13 20.32C8 14 9.5 9 14.82 4.74'),
    path('M16.66 19.66C17 14.5 16 11.5 13.5 9'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  artichoke: P(4, ['bloom'], pop(ALL, [12, 22.5], 0.08)),
  arugula: P(3, ['sway'], swing(ALL, [12, 22], 8)),
  kale: P(3, ['sway'], swing(ALL, [12, 22], 8)),
  spinach: P(4, ['sway'], swing(ALL, [12, 21], 8)),
  chard: P(3, ['sway'], swing(ALL, [12, 22], 8)),
  romaine: P(5, ['sway'], swing(ALL, [12, 21.5], 6)),
  endive: P(3, ['sway'], swing(ALL, [12, 21.5], 6)),
}
