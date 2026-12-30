// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  barrel: 'shopping',
  'cargo-plane': 'shopping',
  'stock-certificate': 'shopping',
  'shopping-list': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  barrel: (p) => [
    path('M7 3h10c2 3 3 6 3 9s-1 6-3 9H7c-2-3-3-6-3-9s1-6 3-9z'),
    path('M4.75 7.5L19.25 7.5'),
    path('M4.75 16.5L19.25 16.5'),
    round(12, 12, 1.5, p),
  ],
  'cargo-plane': (p) => [
    path(
      'M17.7 8.5C17.7 9.04 17.16 9.4 16.38 9.4L13.5 9.4L10.8 13.9L9.6 13.9L10.98 9.4L8.4 9.4L7.32 10.78L6.3 10.78L6.9 8.5L6.3 6.22L7.32 6.22L8.4 7.6L10.98 7.6L9.6 3.1L10.8 3.1L13.5 7.6L16.38 7.6C17.16 7.6 17.7 7.96 17.7 8.5Z',
    ),
    rect(7, 16, 10, 5.5, R(1, p, 2.75)),
    path('M12 16L12 18'),
  ],
  'stock-certificate': (p) => [
    path(
      'M12.5 16.5L4.5 16.5C3.4 16.5 2.5 15.6 2.5 14.5L2.5 5.5C2.5 4.4 3.4 3.5 4.5 3.5L19.5 3.5C20.6 3.5 21.5 4.4 21.5 5.5L21.5 11',
    ),
    round(17, 14.5, 3, p),
    path('M15.2 17L15.2 21L17 19.6L18.8 21L18.8 17'),
    path('M6 12.5L9 9L11.5 10.5L15 7'),
  ],
  'shopping-list': (p) => [
    rect(4.5, 3, 15, 18, R(2, p, 7.5)),
    path('M7.5 8.5L16.5 8.5L15.3 12.5L8.7 12.5Z'),
    path('M9.5 8.5C9.5 5 14.5 5 14.5 8.5'),
    path('M8 15.5L16 15.5'),
    path('M8 18.5L13 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  barrel: P(4, ['rattle'], swing(ALL, [12, 21], 5)),
  'cargo-plane': P(3, ['lift'], lift(0, [12, 8.5], 1)),
  'stock-certificate': P(4, ['pop'], pop([1, 2], [17, 16.25], 0.15)),
  'shopping-list': P(5, ['lift'], lift([1, 2], [12, 9.19], 1)),
}
