// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, pop, stagger, swing, wave } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'golden-gate-bridge': 'places',
  'empire-state-building': 'places',
  'space-needle': 'places',
  'gateway-arch': 'places',
  'mount-rushmore': 'places',
  'capitol-dome': 'places',
  'white-house': 'places',
  'liberty-bell': 'places',
  'hollywood-sign': 'places',
  'cn-tower': 'places',
}

export const recipes: Record<string, Recipe> = {
  'golden-gate-bridge': () => [
    path('M6 21L6 4M9 21L9 4'),
    path('M15 21L15 4M18 21L18 4'),
    path('M6 7h3M15 7h3'),
    path('M2 13C4 12 5 8 6 4M9 4C10.5 12 13.5 12 15 4M18 4C19 8 20 12 22 13'),
    path('M2 16L22 16'),
  ],
  'empire-state-building': () => [
    path('M12 2v4'),
    path('M10.5 9L10.5 6L13.5 6L13.5 9'),
    path('M9 14V9h6v5'),
    path('M7 21v-7h10v7'),
    path('M10.5 12L10.5 21M13.5 12L13.5 21'),
    path('M3 21L21 21'),
  ],
  'space-needle': () => [
    path('M12 2L12 5.5'),
    path('M7 8C8 6.5 9.5 5.5 12 5.5S16 6.5 17 8'),
    path('M3 8h18l-3 3H6z'),
    path('M9 11C11.5 14.5 11.5 17 9 21.5M15 11C12.5 14.5 12.5 17 15 21.5'),
    path('M12 11L12 21.5'),
    path('M6 21.5L18 21.5'),
  ],
  'gateway-arch': () => [
    path('M3 21C5 9 8 3 12 3s7 6 9 18'),
    path('M7 21C8 13 9.5 7.5 12 7.5S16 13 17 21'),
    path('M3 21L21 21'),
  ],
  'mount-rushmore': (p) => [
    path('M2 21L4 9L8 4L13 2.5L18 4.5L21 10L22 22'),
    round(7.5, 11, 2.5, p),
    round(13.5, 9.5, 2.5, p),
    round(18, 13.5, 2, p),
    path('M5 21C5 18 6 16.5 7.5 16.5S10 18 11 21M11 21C11 17 12 15 13.5 15S16 17 16 21'),
  ],
  'capitol-dome': (p) => [
    path('M12 2L12 4.5'),
    path('M10.5 7L10.5 5.8C10.5 5 11.2 4.5 12 4.5S13.5 5 13.5 5.8L13.5 7Z'),
    path('M7 13C7 9.5 9 7 12 7S17 9.5 17 13'),
    rect(6, 13, 12, 3, R(0.5, p, 1.5)),
    path('M3 21L3 16L21 16L21 21M7 16L7 21M10.5 16L10.5 21M13.5 16L13.5 21M17 16L17 21'),
    path('M3 21L21 21'),
  ],
  'white-house': (p) => [
    path('M8 10L12 6.5L16 10Z'),
    path('M12 6.5L12 3L15 3L15 4.5L12 4.5'),
    rect(3, 10, 18, 11, R(0.5, p, 5.5)),
    path('M9 10v11M12 10v11M15 10v11'),
    path('M5.5 14.5L5.5 13.5M5.5 17.5L5.5 17.5M18.5 13.5L18.5 13.5M18.5 17.5L18.5 17.5'),
    path('M2 21L22 21'),
  ],
  'liberty-bell': (p) => [
    rect(5, 2.5, 14, 3.5, R(1, p, 1.75)),
    path('M10 6L10 8.37M14 6L14 8.37'),
    path('M5 18C7 16 6.5 8 12 8S17 16 19 18Z'),
    path('M5 18L5 20.5L19 20.5L19 18'),
    path('M13 20.5L12 17.5L14 15.5L13 12.5'),
  ],
  'hollywood-sign': (p) => [
    path('M3 11L3 4M6.5 11L6.5 4M3 7.5L6.5 7.5'),
    round(12, 7.5, 2.5, p),
    path('M17.5 4L17.5 11L21 11'),
    path('M2 20C5 16 8 14 12 14S19 16 22 20'),
    path('M4.7 11L4.7 16.56M12 11L12 14M19.3 11L19.3 16.56'),
  ],
  'cn-tower': (p) => [
    path('M12 2.5L12 7'),
    rect(9, 10, 6, 3, R(1.5, p, 1.5)),
    path('M10.5 10L10.5 7L13.5 7L13.5 10'),
    path('M11 13L9 22M13 13L15 22M12 13L12 22'),
    path('M5 22L19 22'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'golden-gate-bridge': P(5, ['bob'], lift(4, [12, 16], 0.8)),
  'empire-state-building': P(6, ['lift'], lift([0, 1], [12, 9], 1)),
  'space-needle': P(6, ['lift'], lift([0, 1, 2], [12, 11], 1)),
  'gateway-arch': P(3, ['pop'], pop([0, 1], [12, 21], 0.08)),
  'mount-rushmore': P(5, ['pop'], pop(2, [13.5, 9.5], 0.1)),
  'capitol-dome': P(6, ['pop'], pop([0, 1, 2], [12, 13], 0.08)),
  'white-house': P(6, ['swing'], on(1, [12, 4], wave(1, { n: 2, r: 8 }))),
  'liberty-bell': P(5, ['swing'], swing([1, 2, 3, 4], [12, 6], 8)),
  'hollywood-sign': P(5, ['stagger'], ...stagger([0, 1, 2], { x: 0, y: -1 })),
  'cn-tower': P(5, ['lift'], lift(0, [12, 7], 0.8)),
}
