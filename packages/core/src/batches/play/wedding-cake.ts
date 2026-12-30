// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'wedding-cake': 'play',
  'champagne-toast': 'play',
  'birthday-candles': 'play',
  'banner-bunting': 'play',
  'ticket-booth': 'play',
}

export const recipes: Record<string, Recipe> = {
  'wedding-cake': (p) => [
    rect(3.5, 15, 17, 6, R(1.5, p, 3)),
    rect(6, 10, 12, 5, R(1.5, p, 2.5)),
    rect(8.5, 6, 7, 4, R(1, p, 2)),
    path('M12 6c-2-1-3-2-2-3s2 0 2 1c0-1 1-2 2-1s0 2-2 3z'),
  ],
  'champagne-toast': () => [
    path('M4 7L9 5.5L11 10.5C11.5 12.5 10.5 14 9 14.5S5.8 14 5.2 12Z'),
    path('M20 7L15 5.5L13 10.5C12.5 12.5 13.5 14 15 14.5S18.2 14 18.8 12Z'),
    path('M8.5 14.7L10 20.5M7.5 20.5L12.5 20.5'),
    path('M15.5 14.7L14 20.5M16.5 20.5L11.5 20.5'),
    path('M12 2.5L12 4.5M8.5 3L9.5 4.5M15.5 3L14.5 4.5'),
  ],
  'birthday-candles': (p) => [
    rect(4.5, 11.5, 3, 9.5, R(1, p, 1.5)),
    rect(10.5, 10, 3, 11, R(1, p, 1.5)),
    rect(16.5, 11.5, 3, 9.5, R(1, p, 1.5)),
    path('M6 9C4.5 8.5 4.5 7 6 4.5C7.5 7 7.5 8.5 6 9Z'),
    path('M12 7.5C10.5 7 10.5 5.5 12 3C13.5 5.5 13.5 7 12 7.5Z'),
    path('M18 9C16.5 8.5 16.5 7 18 4.5C19.5 7 19.5 8.5 18 9Z'),
    path('M3 21L21 21'),
  ],
  'banner-bunting': () => [
    path('M2.5 7.5C7.5 11 16.5 11 21.5 7.5'),
    path('M3.5 8.5L8.5 10.3L4.8 16Z'),
    path('M9.5 10.3L14.5 10.3L12 16.5Z'),
    path('M15.5 10.3L20.5 8.5L19.2 16Z'),
  ],
  'ticket-booth': () => [
    path(
      'M3 8.5L5 3.5L19 3.5L21 8.5C19.5 10.5 18 10.5 16.5 8.5C15 10.5 13.5 10.5 12 8.5C10.5 10.5 9 10.5 7.5 8.5C6 10.5 4.5 10.5 3 8.5Z',
    ),
    path('M4.5 9.86L4.5 21'),
    path('M19.5 9.86L19.5 21'),
    path('M3 21L21 21'),
    path('M8 13L16 13L16 14.5C14.5 14.5 14.5 16.9 16 16.9L16 18L8 18L8 16.9C9.5 16.9 9.5 14.5 8 14.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'wedding-cake': P(4, ['pop'], pop(3, [12, 6], 0.15)),
  'champagne-toast': P(5, ['rattle'], swing([0, 2], [9, 20], -6), swing([1, 3], [15, 20], 6)),
  'birthday-candles': P(7, ['flicker'], flicker(3, [6, 9]), flicker(4, [12, 7.5]), flicker(5, [18, 9])),
  'banner-bunting': P(4, ['swing'], swing(ALL, [12, 7.5], 5)),
  'ticket-booth': P(5, ['lift'], lift(4, [12, 15.5], 1)),
}
