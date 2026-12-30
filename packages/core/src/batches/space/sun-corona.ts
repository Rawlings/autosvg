// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sun-corona': 'space',
  'solar-flare': 'space',
  'mercury-planet': 'space',
  'crescent-moon': 'space',
  'full-moon': 'space',
  'solar-eclipse': 'space',
}

export const recipes: Record<string, Recipe> = {
  'sun-corona': (p) => [
    round(12, 12, 4.5, p),
    path(
      'M12 7.5C10.5 5.5 11 3.5 13 2.5M15.2 8.8C15.5 6.5 17 5.2 19 5M16.5 12C18.5 10.5 20.5 11 21.5 13M15.2 15.2C17.5 15.5 18.8 17 19 19M12 16.5C13.5 18.5 13 20.5 11 21.5M8.8 15.2C8.5 17.5 7 18.8 5 19M7.5 12C5.5 13.5 3.5 13 2.5 11M8.8 8.8C6.5 8.5 5.2 7 5 5',
    ),
  ],
  'solar-flare': (p) => [
    round(10, 14, 7, p),
    path('M11.2 7.1C11.5 4.5 14 4.5 14.5 2.5C16 4 16 5.5 15.5 6.5C17.5 6 19 4.5 21 3.5C21.5 8 20 11.5 16.9 12.8'),
    path('M7 14a3 3 0 0 1 3-3'),
  ],
  'mercury-planet': (p) => [
    path('M3 3.5C6 5.5 7.5 8.5 7.5 12S6 18.5 3 20.5'),
    round(15.5, 12, 6, p),
    round(14, 10, 1.5, p),
    round(17, 14.5, 1, p),
    dot(17.5, 9.5),
    path('M8 6L9.5 4.8M8 18L9.5 19.2'),
  ],
  'crescent-moon': () => [
    path('M12.5 3.5A8.5 8.5 0 1 0 19.5 16.5C13 18 9 10 12.5 3.5Z'),
    path('M17 4.5Q17.3 7.2 20 7.5Q17.3 7.8 17 10.5Q16.7 7.8 14 7.5Q16.7 7.2 17 4.5Z'),
  ],
  'full-moon': (p) => [round(12, 12, 9.5, p), round(9, 9, 2.5, p), round(15, 15, 2, p), dot(15.5, 8), dot(8.5, 15.5)],
  'solar-eclipse': (p) => [
    round(15.5, 12, 5, p),
    path('M13.25 7.54A5 5 0 1 0 13.25 16.46'),
    path('M2.5 12L4 12'),
    path('M5 6L6.5 7.5'),
    path('M5 18L6.5 16.5'),
    path('M11 3.5L11 5'),
    path('M11 19L11 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sun-corona': P(2, ['pulse'], pop(1, [12, 12], 0.06)),
  'solar-flare': P(3, ['burst'], pop(1, [13, 11], 0.1)),
  'mercury-planet': P(6, ['orbit'], lift([1, 2, 3, 4], [15.5, 12], 1)),
  'crescent-moon': P(2, ['swing'], swing(0, [11.64, 12], 8)),
  'full-moon': P(5, ['pulse'], pop(ALL, [12, 12], 0.08)),
  'solar-eclipse': P(7, ['pass'], lift(0, [15.5, 12], 1)),
}
