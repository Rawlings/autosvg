// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, ramp, rattle, withStates } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'passport-cover': 'shopping',
  'neck-pillow': 'shopping',
  'travel-adapter': 'shopping',
  'packing-cube': 'shopping',
  'toiletry-bag': 'shopping',
  'money-belt': 'shopping',
  'passport-wallet': 'shopping',
  'suitcase-strap': 'shopping',
  'luggage-lock': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'passport-cover': (p) => [
    rect(5, 3, 14, 18, R(2, p, 7)),
    round(12, 10, 3.5, p),
    path('M8.5 10L15.5 10M12 6.5C10.2 8.5 10.2 11.5 12 13.5C13.8 11.5 13.8 8.5 12 6.5Z'),
    path('M9 17L15 17'),
  ],
  'neck-pillow': () => [
    path(
      'M8 20.5C4.5 19.5 3 16.5 3 12.5C3 7 7 3.5 12 3.5S21 7 21 12.5C21 16.5 19.5 19.5 16 20.5C14 21 13 19 14 17.5C15.5 16 16 14.5 16 12.5C16 10 14.2 8.5 12 8.5S8 10 8 12.5C8 14.5 8.5 16 10 17.5C11 19 10 21 8 20.5Z',
    ),
  ],
  'travel-adapter': (p) => [
    rect(5, 8, 14, 13, R(3, p, 6.5)),
    path('M9 8L9 3'),
    path('M15 8L15 3'),
    round(9.5, 14.5, 1, p),
    round(14.5, 14.5, 1, p),
  ],
  'packing-cube': (p) => [
    rect(3, 6.5, 18, 14, R(3, p, 7)),
    path('M9 6.5L9 5A1.5 1.5 0 0 1 10.5 3.5L13.5 3.5A1.5 1.5 0 0 1 15 5L15 6.5'),
    path('M3 11L21 11'),
    path('M16 11L16 13.5'),
    rect(7, 14, 7, 3.5, R(1, p, 1.75)),
  ],
  'toiletry-bag': (p) => [
    path(
      'M3 14C3 12 4.5 11 6.5 11L17.5 11C19.5 11 21 12 21 14L21 18.5C21 19.7 20.2 20.5 19 20.5L5 20.5C3.8 20.5 3 19.7 3 18.5Z',
    ),
    path('M3 15L21 15'),
    path('M8 11L8 4'),
    path('M8 4H11V7H8'),
    path('M14 11V8a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3'),
    rect(14.5, 4.5, 3, 2.5, R(0.5, p, 1.25)),
  ],
  'money-belt': (p) => [
    rect(5.5, 6.5, 13, 12, R(3, p, 6)),
    path('M2.5 11L5.5 11'),
    path('M18.5 11L21.5 11'),
    path('M8 9.5L16 9.5'),
    path('M13.5 12L11.5 12A1.25 1.25 0 0 0 11.5 14.5L12.5 14.5A1.25 1.25 0 0 1 12.5 17L10.5 17'),
  ],
  'passport-wallet': (p) => [
    rect(3, 11, 18, 10, R(2, p, 5)),
    path('M6 11V3H18V11'),
    round(12, 7, 1.5, p),
    path('M21 13.8L16.5 13.8A2 2 0 0 0 16.5 17.8L21 17.8'),
  ],
  'suitcase-strap': (p) => [
    rect(4, 6.5, 16, 14.5, R(2.5, p, 7.25)),
    path('M9 6.5L9 4.5A1 1 0 0 1 10 3.5L14 3.5A1 1 0 0 1 15 4.5L15 6.5'),
    path('M4 11.5L9.5 11.5M14.5 11.5L20 11.5M4 16L9.5 16M14.5 16L20 16'),
    rect(9.5, 10, 5, 7.5, R(1, p, 2.5)),
    path('M12 12.5L12 15'),
  ],
  'luggage-lock': (p) => [
    path('M8 10.5L8 7A4 4 0 0 1 16 7L16 10.5'),
    rect(5, 10.5, 14, 11, R(2.5, p, 5.5)),
    rect(8, 14, 2.5, 4, R(0.8, p, 1.25)),
    rect(11, 14, 2.5, 4, R(0.8, p, 1.25)),
    rect(13.5, 14, 2.5, 4, R(0.8, p, 1.25)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'passport-cover': P(4, ['pop'], pop([1, 2], [12, 10], 0.1)),
  'neck-pillow': P(1, ['puff'], pop(ALL, [12, 12.04], 0.08)),
  'travel-adapter': P(5, ['plug'], press(ALL, [12, 12], 1)),
  'packing-cube': P(5, ['zip'], rattle(3, [16, 12.25], 1.5)),
  'toiletry-bag': P(6, ['bounce'], lift(ALL, [12, 20.5], 1)),
  'money-belt': P(5, ['rattle'], rattle(ALL, [12, 12.5], 0.8)),
  'passport-wallet': P(4, ['slide'], lift([1, 2], [12, 7], 0.6)),
  'suitcase-strap': P(5, ['cinch'], pop([3, 4], [12, 13.75], 0.15)),
  'luggage-lock': withStates(P(5, ['unlock', 'open'], lift(0, [12, 6.75], 1), on(0, ramp(2, { x: 0, y: -2 }))), [
    'open',
  ]),
}
