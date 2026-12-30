// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pulse, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  salmon: 'animals',
  tuna: 'animals',
  trout: 'animals',
  cod: 'animals',
  mackerel: 'animals',
  sardine: 'animals',
}

export const recipes: Record<string, Recipe> = {
  salmon: () => [
    path(
      'M2.5 12C6 7.5 10 6.5 13.5 7.5C15.5 8 17 10 18 10.5L21.5 7.5C20.5 10.5 20.5 13.5 21.5 16.5L18 13.5C16 15.5 13 17.5 9.5 17C6 16.5 4 14.5 2.5 12Z',
    ),
    path('M2.5 12L7 12.5'),
    path('M10 9.5C11.5 11 11.5 14 10 15.5'),
    dot(6.5, 10),
    dot(13, 11),
    dot(15, 13),
  ],
  tuna: () => [
    path('M2.5 12.5C5 7.5 13 7 18 11.5L21.5 7C19.5 10 19.5 14.5 21.5 18L18 13.5C13 18 5 17.5 2.5 12.5Z'),
    path('M9.5 8.5C11 5.5 12.5 4 15.5 3C14.5 5.5 14.5 7.5 14.5 9.3'),
    path('M9.48 16.57C11 19 12.5 20.5 15.5 21.5C14.5 19 14.5 17 14.57 15.66'),
    dot(7, 12),
  ],
  trout: () => [
    path(
      'M2.5 13C5 9.5 9 9 13 9.5C15 10 17 11.5 18 11.5L21.5 9.5L21.5 16.5L18 14.5C16 16 13.5 17 10 17C6 17 4 15.5 2.5 13Z',
    ),
    path('M10 9.34C11 6.7 13 6.2 15 6.7L14 9.8'),
    dot(6.5, 12.5),
    dot(10, 12.5),
    dot(12.5, 14),
    dot(15, 13),
  ],
  cod: () => [
    path(
      'M2.5 12.5C4 9 7 8.5 10 9C13 9.5 16 11 18 11L21 9C21.5 11 21.5 14 21 16L18 14C15 15 12 17 8 16.5C5 16 3 14.5 2.5 12.5Z',
    ),
    path('M7 9L9.5 6L11 9.2M12 9.5L15 7.5L15.54 10.55'),
    path('M5.08 15.55L4.5 19'),
    dot(6.5, 12),
  ],
  mackerel: () => [
    path(
      'M2.5 12C6 8 11 7.5 15 9.5C16.5 10.5 17.5 11 18 11L21.5 6.5C20.5 10 20.5 14 21.5 17.5L18 13C15 15.5 11 17 7.5 16C5.5 15.5 3.5 14 2.5 12Z',
    ),
    path('M10 10.5C9.3 11.5 10.7 12.5 10 13.5M13 10.5C12.3 11.5 13.7 12.5 13 13.5'),
    dot(6.5, 12),
  ],
  sardine: () => [
    path('M2.5 8C6 4 12 4 16.5 7.5L20 5L20 11L16.5 8.5C12 12 6 12 2.5 8Z'),
    path('M4.5 17C8 13 14 13 18.5 16.5L21.5 14L21.5 20L18.5 17.5C14 21 8 21 4.5 17Z'),
    dot(7, 8),
    dot(9, 17),
  ],
}

export const poses: Record<string, PoseSpec> = {
  salmon: P(6, ['swing'], swing(ALL, [2.5, 12.11], 6)),
  tuna: P(4, ['swing'], swing(ALL, [2.5, 12.25], 6)),
  trout: P(6, ['swing'], swing(ALL, [2.5, 11.76], 6)),
  cod: P(4, ['swing'], swing(ALL, [2.5, 12.5], 6)),
  mackerel: P(3, ['swing'], swing(ALL, [2.5, 12], 6)),
  sardine: P(
    4,
    ['stagger'],
    on([0, 2], [11.25, 8], pulse(1, { t: 0, w: 0.6, x: -1 })),
    on([1, 3], [13, 17], pulse(1, { t: 0.4, w: 0.6, x: -1 })),
  ),
}
