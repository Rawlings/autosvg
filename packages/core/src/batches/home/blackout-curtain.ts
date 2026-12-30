// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, pulse, stagger, swing, wave } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'blackout-curtain': 'home',
  duvet: 'home',
  hammock: 'home',
  'sound-conditioner': 'home',
}

export const recipes: Record<string, Recipe> = {
  'blackout-curtain': () => [
    path('M3.5 3L20.5 3'),
    path('M3.5 3L3.5 20C4.7 21.2 7 21.2 8.5 20C8.5 14 7.7 9 8.1 3'),
    path('M20.5 3L20.5 20C19.3 21.2 17 21.2 15.5 20C15.5 14 16.3 9 15.9 3'),
    path('M12.8 9C11.2 9 10.2 10.2 10.2 11.8S11.2 14.6 12.8 14.6C12 13.8 11.7 12.9 11.7 11.8S12 9.8 12.8 9Z'),
  ],
  duvet: () => [
    path(
      'M4 4C5.5 2.5 10.5 2.5 12 4C13.5 2.5 18.5 2.5 20 4C21.5 5.5 21.5 10.5 20 12C21.5 13.5 21.5 18.5 20 20C18.5 21.5 13.5 21.5 12 20C10.5 21.5 5.5 21.5 4 20C2.5 18.5 2.5 13.5 4 12C2.5 10.5 2.5 5.5 4 4Z',
    ),
    path('M12 4C11 6.5 11 9.5 12 12S13 17.5 12 20'),
    path('M4 12C6.5 11 9.5 11 12 12S17.5 13 20 12'),
  ],
  hammock: () => [
    path('M3 4L3 21'),
    path('M21 4L21 21'),
    path('M6 11C9.5 13.5 14.5 13.5 18 11C17 14.5 14.8 16.5 12 16.5S7 14.5 6 11Z'),
    path('M3 7l3 4M21 7l-3 4'),
  ],
  'sound-conditioner': () => [
    path(
      'M3.5 19.5C3.5 14.5 7.3 11 12 11S20.5 14.5 20.5 19.5C20.5 20.5 19.5 21 18.5 21L5.5 21C4.5 21 3.5 20.5 3.5 19.5Z',
    ),
    path('M8 15.5L16 15.5'),
    path('M8 18.25L16 18.25'),
    path('M8 7.5C10.5 5.5 13.5 5.5 16 7.5'),
    path('M6 4.5C9.5 2 14.5 2 18 4.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'blackout-curtain': P(
    4,
    ['close'],
    on(1, [3.5, 11.95], pulse(1, { t: 0, w: 0.7, h: 0.12 })),
    on(2, [20.5, 11.95], pulse(1, { t: 0, w: 0.7, h: 0.12 })),
    on(3, [11.5, 11.8], pulse(1, { t: 0.3, w: 0.7, s: -0.15 })),
  ),
  duvet: P(3, ['fluff'], pop(ALL, [12, 12], 0.06), on([1, 2], [12, 12], wave(1, { n: 2, r: 3 }))),
  hammock: P(4, ['sway'], swing([2, 3], [12, 7], 8)),
  'sound-conditioner': P(
    5,
    ['hum'],
    ...stagger([3, 4], { x: 0, y: -1 }),
    on(0, [12, 21], pulse(1, { t: 0.3, w: 0.7, s: 0.04 })),
  ),
}
