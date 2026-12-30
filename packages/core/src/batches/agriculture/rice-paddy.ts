// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'rice-paddy': 'agriculture',
  'sunflower-field': 'agriculture',
  'wheat-sheaf': 'agriculture',
  'rice-stalk': 'agriculture',
  'oat-ear': 'agriculture',
  'soybean-plant': 'agriculture',
  sugarcane: 'agriculture',
}

export const recipes: Record<string, Recipe> = {
  'rice-paddy': () => [
    path('M7 12L7 4M7 12C7 8.5 5.5 6.5 3 6M7 12C7 8.5 8.5 6.5 11 6'),
    path('M17 12L17 4M17 12C17 8.5 15.5 6.5 13 6M17 12C17 8.5 18.5 6.5 21 6'),
    path('M2.5 15C4.1 14 5.7 14 7.25 15S10.45 16 12 15S15.2 14 16.75 15S19.95 16 21.5 15'),
    path('M2.5 19C4.1 18 5.7 18 7.25 19S10.45 20 12 19S15.2 18 16.75 19S19.95 20 21.5 19'),
  ],
  'sunflower-field': (p) => [
    path(
      'M7.5 3.5C9 2.5 10.5 3.5 10 5.3C11.8 5 12.5 7 11 8C12.5 9 11.8 11 10 10.7C10.5 12.5 9 13.5 7.5 12.5C6 13.5 4.5 12.5 5 10.7C3.2 11 2.5 9 4 8C2.5 7 3.2 5 5 5.3C4.5 3.5 6 2.5 7.5 3.5Z',
    ),
    round(7.5, 8, 1.5, p),
    path(
      'M17 8.5C18.2 7.7 19.4 8.5 19 9.9C20.4 9.7 21 11.2 19.8 12C21 12.8 20.4 14.3 19 14.1C19.4 15.5 18.2 16.3 17 15.5C15.8 16.3 14.6 15.5 15 14.1C13.6 14.3 13 12.8 14.2 12C13 11.2 13.6 9.7 15 9.9C14.6 8.5 15.8 7.7 17 8.5Z',
    ),
    round(17, 12, 1, p),
    path('M7.5 12.5L7.5 21M17 15.5L17 21M2.5 21L21.5 21'),
  ],
  'wheat-sheaf': (p) => [
    path('M9 13L6 8.5M12 13L12 8M15 13L18 8.5'),
    path('M9 16L5.5 21M12 16L12 21M15 16L18.5 21'),
    rect(8, 13, 8, 3, R(1, p, 1.5)),
    path('M6 8.5C4 7.5 3 5.5 3.5 3C6 3.5 7 6 6 8.5Z'),
    path('M12 8C10 6.5 10 4.5 12 2.5C14 4.5 14 6.5 12 8Z'),
    path('M18 8.5C20 7.5 21 5.5 20.5 3C18 3.5 17 6 18 8.5Z'),
  ],
  'rice-stalk': () => [
    path('M4.5 20.5C4.5 11.5 6.5 3.5 12.5 3.5C16 3.5 18 6 18 9.5'),
    path('M18 9.5C19.5 11 19.5 13 18 14C16.5 13 16.5 11 18 9.5Z'),
    path('M13 4C14.5 5.5 14.5 7.5 13 8.5C11.5 7.5 11.5 5.5 13 4Z'),
    path('M8.5 6C10 7.5 10 9.5 8.5 10.5C7 9.5 7 7.5 8.5 6Z'),
    path('M4.74 15.47C8 15.5 10 14 10.5 11.5'),
  ],
  'oat-ear': () => [
    path('M12 21V3'),
    path('M12 6C15 6 17 7 17 9.5'),
    path('M12 11C9 11 7 12 7 14.5'),
    path('M17 9.5C18.5 11 19 13 17 14.5C15 13 15.5 11 17 9.5Z'),
    path('M7 14.5C8.5 16 9 18 7 19.5C5 18 5.5 16 7 14.5Z'),
    path('M12 3C13.5 4 14 5.5 12 7C10 5.5 10.5 4 12 3Z'),
  ],
  'soybean-plant': () => [
    path('M12 21V6'),
    path('M12 6C9.5 6 8 5 8 3C10.5 3 12 4 12 6C12 4 13.5 3 16 3C16 5 14.5 6 12 6Z'),
    path(
      'M12 10C14 8.5 16 9.5 16.5 11C18 10.5 19.5 11.5 19.5 13C21 13 21.5 14.5 21 16.5C19 17 18 16 18 15C16.5 15.5 15 14.5 15 13C13.5 13 12 12 12 10Z',
    ),
    path(
      'M12 12C10 10.5 8 11.5 7.5 13C6 12.5 4.5 13.5 4.5 15C3 15 2.5 16.5 3 18.5C5 19 6 18 6 17C7.5 17.5 9 16.5 9 15C10.5 15 12 14 12 12Z',
    ),
    path('M8 21L16 21'),
  ],
  sugarcane: (p) => [
    rect(7, 6, 3.5, 15, R(1, p, 1.75)),
    rect(13.5, 8.5, 3.5, 12.5, R(1, p, 1.75)),
    path('M7 11L10.5 11'),
    path('M7 16L10.5 16'),
    path('M13.5 14L17 14'),
    path('M8.75 6C8.5 4 6.5 2.5 4 3M8.75 6C9 4 10.75 2.5 13.25 2.5M15.25 8.5C15.5 6.5 17.25 5 20.25 5.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'rice-paddy': P(4, ['swing'], swing(0, [7, 12], 6), swing(1, [17, 12], 6)),
  'sunflower-field': P(5, ['swing'], swing([0, 1], [7.5, 21], 5), swing([2, 3], [17, 21], 5)),
  'wheat-sheaf': P(6, ['swing'], swing(ALL, [12, 21], 4)),
  'rice-stalk': P(5, ['swing'], swing(ALL, [4.5, 20.5], 5)),
  'oat-ear': P(6, ['swing'], swing(ALL, [12, 21], 5)),
  'soybean-plant': P(5, ['swing'], swing(ALL, [12, 21], 4)),
  sugarcane: P(6, ['swing'], swing(ALL, [12, 21], 4)),
}
