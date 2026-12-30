// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fairy-wings': 'holidays',
  'angel-wings': 'holidays',
  'devil-horns': 'holidays',
  'pirate-hat': 'holidays',
  'knight-helmet': 'holidays',
  'viking-helmet': 'holidays',
  'princess-crown': 'holidays',
  'superhero-mask': 'holidays',
  'animal-ear-headband': 'holidays',
  'fake-mustache-glasses': 'holidays',
}

export const recipes: Record<string, Recipe> = {
  'fairy-wings': () => [
    path('M11 12C10 6.5 6 3 2.5 2.5C3 8 5.5 12 11 12Z'),
    path('M13 12C14 6.5 18 3 21.5 2.5C21 8 18.5 12 13 12Z'),
    path('M11 12C7 12.5 4.5 15.5 4.5 21C8.5 20 11 16.5 11 12Z'),
    path('M13 12C17 12.5 19.5 15.5 19.5 21C15.5 20 13 16.5 13 12Z'),
    path('M12 2.5Q12.4 4.6 14.5 5Q12.4 5.4 12 7.5Q11.6 5.4 9.5 5Q11.6 4.6 12 2.5Z'),
  ],
  'angel-wings': () => [
    path('M10.5 12C9 8 5.5 7 2.5 8C2.5 11 3.5 12.5 5.5 12.5C5 14.5 6 16 8 16C8 18.5 9 20 10.5 21Z'),
    path('M13.5 12C15 8 18.5 7 21.5 8C21.5 11 20.5 12.5 18.5 12.5C19 14.5 18 16 16 16C16 18.5 15 20 13.5 21Z'),
    path('M7.5 5.5C7.5 2.8 16.5 2.8 16.5 5.5S7.5 8.2 7.5 5.5Z'),
  ],
  'devil-horns': () => [
    path('M5.5 18.1C3 14.5 2.5 9.5 4.5 4.5C5.5 10 7.5 13 10.5 16.1'),
    path('M18.5 18.1C21 14.5 21.5 9.5 19.5 4.5C18.5 10 16.5 13 13.5 16.1'),
    path('M3 20Q12 12 21 20'),
  ],
  'pirate-hat': (p) => [
    path(
      'M2.5 14C5.5 14 6 12 6.5 10C7.5 6 9.5 4 12 4S16.5 6 17.5 10C18 12 18.5 14 21.5 14C19.5 18 16.5 19.5 12 19.5S4.5 18 2.5 14Z',
    ),
    round(12, 10.5, 2.5, p),
    path('M9 14.5L15 17'),
    path('M15 14.5L9 17'),
  ],
  'knight-helmet': () => [
    path('M5 21.5L5 12C5 8 7.5 5.5 11.5 5.5S18 8 18 12L18 21.5Q11.5 18.5 5 21.5Z'),
    path('M5 12L18 12'),
    path('M11.5 12L11.5 20'),
    path('M11.5 5.5C11.5 2 16.5 2 19.5 4'),
  ],
  'viking-helmet': (p) => [
    path('M6 18L6 14A6 6.5 0 0 1 18 14L18 18Z'),
    rect(5, 18, 14, 3, R(1, p, 1.5)),
    path('M6.31 11.94C3 11.5 2 7 3.5 3C4.5 6.5 6.5 7.5 8.94 8.41'),
    path('M17.69 11.94C21 11.5 22 7 20.5 3C19.5 6.5 17.5 7.5 15.06 8.41'),
    path('M12 7.5L12 18'),
  ],
  'princess-crown': (p) => [
    path('M5 20.5L4 10.5L8.5 14.5L12 7.5L15.5 14.5L20 10.5L19 20.5Q12 17.5 5 20.5Z'),
    round(12, 5.5, 1.5, p),
    round(4, 8.5, 1, p),
    round(20, 8.5, 1, p),
    round(12, 15, 1, p),
  ],
  'superhero-mask': () => [
    path(
      'M2.5 7C5.5 5 8.5 7 12 7S18.5 5 21.5 7C21.5 13 19.5 17 16.5 17C14 17 13.5 14 12 14S10 17 7.5 17C4.5 17 2.5 13 2.5 7Z',
    ),
    path('M6 11.5Q8 9 10.5 11.5Q8.5 13.5 6 11.5Z'),
    path('M13.5 11.5Q16 9 18 11.5Q15.5 13.5 13.5 11.5Z'),
  ],
  'animal-ear-headband': () => [
    path('M3.5 20C3.5 12 7 8 12 8S20.5 12 20.5 20'),
    path('M5 12.5L4.5 4.5L10.5 8.2'),
    path('M19 12.5L19.5 4.5L13.5 8.2'),
  ],
  'fake-mustache-glasses': (p) => [
    round(6.5, 7.5, 3.5, p),
    round(17.5, 7.5, 3.5, p),
    path('M10 7L14 7'),
    path('M12 9.5C11.5 11.5 10 13 12 13.3S12.5 11.5 12 9.5Z'),
    path(
      'M12 16C10 14 7.5 14.5 6.5 16C5.5 17.5 3.5 17.5 2.5 16.5C3.5 20 9.5 21 12 17.5C14.5 21 20.5 20 21.5 16.5C20.5 17.5 18.5 17.5 17.5 16C16.5 14.5 14 14 12 16Z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'fairy-wings': P(5, ['swing'], swing([0, 2], [11, 12], -8), swing([1, 3], [13, 12], 8)),
  'angel-wings': P(3, ['swing'], swing(0, [10.5, 13], -9), swing(1, [13.5, 13], 9)),
  'devil-horns': P(3, ['bounce'], lift(ALL, [12, 20], 1)),
  'pirate-hat': P(4, ['bounce'], lift(ALL, [12, 19.5], 1)),
  'knight-helmet': P(4, ['press'], press(1, [11.5, 12], 1), swing(3, [11.5, 5.5], 10)),
  'viking-helmet': P(5, ['rattle'], rattle(ALL, [12, 21], 1)),
  'princess-crown': P(5, ['pop'], pop(ALL, [12, 12.25], 0.08)),
  'superhero-mask': P(3, ['pop'], pop(ALL, [12, 11.56], 0.1)),
  'animal-ear-headband': P(3, ['bounce'], lift(ALL, [12, 20], 1), swing(1, [7, 10], 6), swing(2, [17, 10], -6)),
  'fake-mustache-glasses': P(5, ['bounce'], lift(4, [12, 17.18], 1)),
}
