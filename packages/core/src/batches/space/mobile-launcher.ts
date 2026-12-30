// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'mobile-launcher': 'space',
  'rocket-engine': 'space',
  'rocket-nozzle': 'space',
  fairing: 'space',
  'command-module': 'space',
  'lunar-lander': 'space',
  'moon-rover': 'space',
  'mars-rover': 'space',
  'ingenuity-helicopter': 'space',
  'space-probe': 'space',
}

export const recipes: Record<string, Recipe> = {
  'mobile-launcher': (p) => [
    path('M12 15.5L12 6.5C12 4.5 12.8 3.7 14 2.7C15.2 3.7 16 4.5 16 6.5L16 15.5Z'),
    path('M6 15.5L6 4L8.5 4L8.5 15.5'),
    path('M8.5 7.5L12 7.5'),
    rect(3.5, 15.5, 17, 3, R(1, p, 1.5)),
    rect(4.5, 18.5, 15, 3, R(1.5, p, 1.5)),
    dot(7.5, 20),
    dot(16.5, 20),
  ],
  'rocket-engine': (p) => [
    path('M6 3L18 3'),
    rect(9, 3, 6, 4.5, R(1, p, 2.25)),
    path('M10 7.5L10 9.5C10 12.5 6.5 14.5 6 21L18 21C17.5 14.5 14 12.5 14 9.5L14 7.5'),
    path('M7 16.5L17 16.5'),
    path('M9 5C5.5 5 4.5 8 4.5 11S5.5 14.5 7.8 14.66'),
    path('M15 5C18.5 5 19.5 8 19.5 11S18.5 14.5 16.2 14.66'),
  ],
  'rocket-nozzle': () => [
    path('M9 4.5L15 4.5L15 5C15 8 18.5 10 19.5 15.5L4.5 15.5C5.5 10 9 8 9 5Z'),
    path('M8 2.5L16 2.5'),
    path('M8 18L6.5 21.5'),
    path('M12 18L12 21.5'),
    path('M16 18L17.5 21.5'),
  ],
  fairing: (p) => [
    path('M8.5 21L8.5 9C8.5 6 8 4.5 7 3C4.5 5 3.5 8 3.5 11L3.5 18.5Z'),
    path('M15.5 21L15.5 9C15.5 6 16 4.5 17 3C19.5 5 20.5 8 20.5 11L20.5 18.5Z'),
    rect(10.5, 11, 3, 4, R(0.5, p, 1.5)),
    path('M12 11L12 8M10.5 17.5L13.5 17.5'),
  ],
  'command-module': (p) => [
    path('M10 4L14 4C14.5 7 18 12 20 16.5C19 19.5 16 21 12 21S5 19.5 4 16.5C6 12 9.5 7 10 4Z'),
    path('M4 16.5C8 18.5 16 18.5 20 16.5'),
    round(12, 11, 2, p),
  ],
  'lunar-lander': (p) => [
    path('M8 4h8l2 4-2 4H8L6 8z'),
    rect(6.5, 12, 11, 4, R(1, p, 2)),
    path('M7.5 16L4.5 21M16.5 16L19.5 21'),
    path('M3 21h3M18 21h3'),
    round(12, 8, 2, p),
  ],
  'moon-rover': (p) => [
    path('M3 13.5L21 13.5'),
    round(6, 18, 2.5, p),
    round(18, 18, 2.5, p),
    path('M8 13.5L8 10L14 10'),
    path('M16 13.5L16 7'),
    path('M13 7C13 4 15 2.5 16 2.5S19 4 19 7Z'),
  ],
  'mars-rover': (p) => [
    rect(5, 9.5, 14, 4.5, R(1, p, 2.25)),
    round(6, 18.5, 2, p),
    round(12, 18.5, 2, p),
    round(18, 18.5, 2, p),
    path('M6 16.5L9 14L12 16.5M18 16.5L15 14'),
    path('M15 9.5L15 5.5'),
    rect(12, 2.5, 6, 3, R(1, p, 1.5)),
  ],
  'ingenuity-helicopter': (p) => [
    path('M3 3.5L21 3.5M5 7L19 7'),
    path('M12 3.5L12 10'),
    rect(8.5, 10, 7, 5.5, R(1, p, 2.75)),
    path('M9.5 15.5L5 20.5M14.5 15.5L19 20.5'),
  ],
  'space-probe': (p) => [
    path('M4 7C4 11.5 7.5 14 12 14S20 11.5 20 7Z'),
    path('M12 7L12 3.5'),
    dot(12, 3),
    rect(9.5, 14, 5, 3.5, R(0.5, p, 1.75)),
    path('M9.5 16L3 20.5'),
    path('M14.5 16L21 20.5'),
    path('M12 17.5L12 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'mobile-launcher': P(7, ['crawl'], lift(ALL, [12, 12.1], 1)),
  'rocket-engine': P(6, ['thrust'], rattle(ALL, [12, 3], 0.8)),
  'rocket-nozzle': P(5, ['thrust'], lift([2, 3, 4], [12, 19.75], 1)),
  fairing: P(4, ['split'], lift(0, [6, 12], -1), lift(1, [18, 12], 1)),
  'command-module': P(3, ['spin'], swing(ALL, [12, 12.5], 10)),
  'lunar-lander': P(5, ['land'], lift(ALL, [12, 12.5], 1.2)),
  'moon-rover': P(6, ['drive'], lift(ALL, [12, 11.5], 0.8)),
  'mars-rover': P(7, ['drive'], lift(ALL, [12, 11.5], 0.8)),
  'ingenuity-helicopter': P(4, ['rotor'], pop(0, [12, 5], 0.1)),
  'space-probe': P(7, ['cruise'], lift(ALL, [12, 12], 1)),
}
