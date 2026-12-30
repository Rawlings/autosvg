// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, rattle } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  escargot: 'food',
  'onion-soup': 'food',
  'croque-monsieur': 'food',
  madeleine: 'food',
  profiterole: 'food',
  'baguette-basket': 'food',
  'brie-wheel': 'food',
}

export const recipes: Record<string, Recipe> = {
  escargot: () => [
    path('M3 15.5C3 8 7 4 12.5 4C17 4 20.5 7.2 20.5 11.5C20.5 15.5 17.5 18 14 18C10 18 6 17.5 3 15.5Z'),
    path(
      'M13.5 13.5C12 13.5 10.7 12.5 10.7 10.8C10.7 9 12.2 7.8 14 7.8C16.2 7.8 17.5 9.5 17.5 11.5C17.5 14 15.5 15.5 13 15.5C10.5 15.5 7.5 14.5 6.5 11.5',
    ),
    path('M3 20.5L21 20.5'),
  ],
  'onion-soup': () => [
    path('M5 11L19 11L19 15C19 18.5 16.2 21 13 21L11 21C7.8 21 5 18.5 5 15Z'),
    path('M5 12.5C2 12 2 16.5 5.2 16.58'),
    path('M19 12.5C22 12 22 16.5 18.8 16.58'),
    path('M4 11C4 9 5.5 8.5 7 8.5C7.5 6.5 10 6 12 7.5C14 6 16.5 6.5 17 8.5C18.5 8.5 20 9 20 11Z'),
    path('M8 11L8 13.5C8 14.8 10 14.8 10 13.5L10 11'),
    path('M10 2.5C9 3.5 11 4 10 5.5M14 2.5C13 3.5 15 4 14 5.5'),
  ],
  'croque-monsieur': () => [
    path('M3 9L12 4.5L21 9L12 13.5Z'),
    path('M3 9L3 16L12 20.5L21 16L21 9'),
    path('M3 12.5L6.5 14.3L6.5 16.3L8.5 15.3L12 17L21 12.5'),
  ],
  madeleine: () => [
    path(
      'M12 21C10.5 21 9.5 20.5 9 19.5C6 16 5 13 5 10C5 5.5 8 3 12 3S19 5.5 19 10C19 13 18 16 15 19.5C14.5 20.5 13.5 21 12 21Z',
    ),
    path('M12 6v11'),
    path('M8.5 7.5L10.5 17'),
    path('M15.5 7.5L13.5 17'),
  ],
  profiterole: (p) => [
    round(12, 8, 4, p),
    round(7.5, 15, 4, p),
    round(16.5, 15, 4, p),
    path('M8.5 6C9.5 6.5 9.5 9 10.7 9S11.5 7 12.7 7S13.3 8.5 14.5 8.5S15 7 15.5 6'),
    path('M2.5 21L21.5 21'),
  ],
  'baguette-basket': () => [
    path('M3 14L21 14L19 20C18.8 20.6 18.2 21 17.5 21L6.5 21C5.8 21 5.2 20.6 5 20Z'),
    path('M7 14L3.5 7C2.5 4.5 5.5 3 7 5.5L11 14'),
    path('M10 14L10 5C10 1.5 14 1.5 14 5L14 14'),
    path('M13 14L17 5.5C18.5 3 21.5 4.5 20.5 7L17 14'),
    path('M10 7.5L14 6M10 11L14 9.5'),
  ],
  'brie-wheel': () => [
    path('M13 9.5L20.5 6.8C18.5 5 16 4.5 13 4.5C7.5 4.5 3.5 6.5 3.5 9.5S7.5 14.5 13 14.5C16 14.5 18.5 13.9 20.2 12.7Z'),
    path('M3.5 9.5L3.5 14.5C3.5 17.5 7.5 19.5 13 19.5C16 19.5 18.5 18.9 20.2 17.7L20.2 12.7'),
    path('M13 14.5L13 19.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  escargot: P(3, ['lift'], lift([0, 1], [11.75, 18], 1)),
  'onion-soup': P(6, ['flicker'], flicker(5, [12, 5.5])),
  'croque-monsieur': P(3, ['bounce'], lift(0, [12, 9], 1)),
  madeleine: P(4, ['pop'], pop(ALL, [12, 21], 0.1)),
  profiterole: P(5, ['pop'], pop([0, 3], [12, 8], 0.12)),
  'baguette-basket': P(5, ['lift'], lift([1, 2, 3, 4], [12, 14], 1.2)),
  'brie-wheel': P(3, ['rattle'], rattle(ALL, [12, 19.5], 0.8)),
}
