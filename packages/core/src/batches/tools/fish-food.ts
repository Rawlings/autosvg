// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fish-food': 'tools',
  'hamster-ball': 'tools',
  'rabbit-hutch': 'tools',
  'terrarium-tank': 'tools',
  'bird-nest-box': 'tools',
  'horse-saddle': 'tools',
  'horse-bridle': 'tools',
  'agility-hoop': 'tools',
  'agility-tunnel': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'fish-food': (p) => [
    rect(6, 7, 12, 14, R(2, p, 6)),
    rect(7, 3, 10, 4, R(1, p, 2)),
    path('M15.5 14C14 11 11 11 9.5 13.5L8 12L8 16L9.5 14.5C11 17 14 17 15.5 14Z'),
    dot(13.5, 13.5),
  ],
  'hamster-ball': (p) => [
    round(12, 12, 9.5, p),
    path('M7 16C7 12 9.5 10 12.5 10C14 10 15 10.5 15.5 11C17.5 11.5 18 13 18 14.5C18 15.5 17 16 16 16Z'),
    round(11, 9.5, 1.5, p),
    dot(15.5, 13),
    path('M9 5.5C11 4.7 13 4.7 15 5.5'),
  ],
  'rabbit-hutch': (p) => [
    path('M2.5 8.5L12 3L21.5 8.5'),
    rect(4.5, 8.5, 15, 9, R(0.5, p, 4.5)),
    path('M6 17.5L6 21'),
    path('M18 17.5L18 21'),
    path('M13 8.5L13 17.5M16.2 8.5L16.2 17.5'),
    path('M8 17.5L8 15C6.5 13.5 6 11 7 10.5S8.7 11.5 8.7 13C8.7 11.5 9.4 10 10.4 10.5S10.9 13.5 9.5 15L9.5 17.5'),
  ],
  'terrarium-tank': (p) => [
    rect(3, 7, 18, 14, R(1.5, p, 7)),
    rect(5, 3.5, 14, 3.5, R(1, p, 1.75)),
    path('M8 21L8 14.55M8 17C6 17 5 15.5 5 13.5C7 13.5 8 15 8 17C8 15 9 13.5 11 13.5C11 15.5 10 17 8 17'),
    path('M12.5 21C12.5 18.5 14 17 16 17S19 18.5 19 21'),
  ],
  'bird-nest-box': (p) => [
    path('M3.5 9L12 3L20.5 9'),
    path('M5.5 7.73L5.5 18.5L18.5 18.5L18.5 7.73'),
    round(12, 11, 2.5, p),
    path('M9.5 15.5L14.5 15.5'),
    path('M12 18.5L12 21.5'),
  ],
  'horse-saddle': () => [
    path(
      'M3 8C3 6 5 4.5 6.5 6C8 8 10 9 13 8.5C16 8 16.5 5 18.5 4C20 3.5 21 4.5 21 6C21 9 20 11 18 12.5L16 15.5C13 16.5 8 16.5 6 14.5C4 12.5 3 10.5 3 8Z',
    ),
    path('M11 12L11 16.38'),
    path('M9 20.5L9 19C9 15.5 13 15.5 13 19L13 20.5Z'),
  ],
  'horse-bridle': (p) => [
    path('M8 21C8 17 9 15 10 13L5.5 15.5C4 16 2.5 14 3.5 12.5L10 5L11 2.5L13.5 5C18.5 6.5 20.5 11 20.5 21'),
    path('M6.27 9.3L9.8 13.4'),
    path('M10.31 4.22C11.5 7.5 10 12 7.67 14.3'),
    round(7.5, 14.5, 1.5, p),
    path('M8.5 15.5C11 18 14 17.5 15 15'),
  ],
  'agility-hoop': (p) => [
    round(12, 10, 7, p),
    round(12, 10, 4.5, p),
    path('M3 3L3 21'),
    path('M21 3L21 21'),
    path('M3 10L5 10'),
    path('M19 10L21 10'),
  ],
  'agility-tunnel': () => [
    path('M3 20L3 15C3 8.5 7 4.5 12.5 4.5S21.5 9 21.5 15L21.5 20L13.5 20L13.5 15C13.5 14 13 13.5 13 13.44'),
    path('M3 20C3 15.5 5 13 7.5 13S12 15.5 12 20Z'),
    path('M5.01 8.14L9.76 13.8'),
    path('M12.5 4.5L12.89 13.7'),
    path('M19.29 7.78L13.5 15'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'fish-food': P(4, ['rattle'], rattle(ALL, [12, 21], 1)),
  'hamster-ball': P(5, ['swing'], swing(ALL, [12, 12], 8)),
  'rabbit-hutch': P(6, ['rattle'], rattle(5, [8.7, 17.5], 0.8)),
  'terrarium-tank': P(4, ['swing'], swing(2, [8, 21], 5)),
  'bird-nest-box': P(5, ['swing'], swing(ALL, [12, 21.5], 4)),
  'horse-saddle': P(3, ['swing'], swing([1, 2], [11, 12], 8)),
  'horse-bridle': P(5, ['rattle'], rattle(ALL, [11.84, 21], 0.8)),
  'agility-hoop': P(6, ['swing'], swing([0, 1], [12, 10], 6)),
  'agility-tunnel': P(5, ['pop'], pop(ALL, [12.25, 20], 0.08)),
}
