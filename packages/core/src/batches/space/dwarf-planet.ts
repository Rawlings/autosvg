// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'dwarf-planet': 'space',
  'ringed-gas-giant': 'space',
  'planet-moon-pair': 'space',
  'planet-cutaway': 'space',
  'red-giant-star': 'space',
  'white-dwarf': 'space',
  protostar: 'space',
  'accretion-disk': 'space',
  'elliptical-galaxy': 'space',
}

export const recipes: Record<string, Recipe> = {
  'dwarf-planet': (p) => [
    round(10.5, 13, 6.5, p),
    round(8.5, 11, 1, p),
    dot(12.5, 15.5),
    path('M15 4.5C18.5 5 20.3 8.5 20 11.5'),
    dot(19, 17.5),
    dot(4.5, 5),
  ],
  'ringed-gas-giant': (p) => [
    round(12, 12, 7, p),
    path('M5.4 9.5L18.6 9.5'),
    path('M5.42 14.39C3.1 15.3 2.1 16.3 2.5 17C3.5 18.8 9 18 14 16S22.5 11 21.5 9.2C21.1 8.5 19.8 8.2 18 8.4'),
  ],
  'planet-moon-pair': (p) => [
    round(9.5, 14, 7, p),
    round(18, 6, 3, p),
    path('M2.81 12C6.5 14 12 14 16.19 12'),
    dot(8, 17.5),
  ],
  'planet-cutaway': (p) => [
    path('M12 12L12 2.5A9.5 9.5 0 1 0 21.5 12Z'),
    path('M12 7A5 5 0 1 0 17 12'),
    round(12, 12, 2, p),
  ],
  'red-giant-star': (p) => [
    round(12, 12, 6.5, p),
    path('M12 8Q12.6 11.4 16 12Q12.6 12.6 12 16Q11.4 12.6 8 12Q11.4 11.4 12 8Z'),
    path(
      'M7 4C5.7 4.8 4.8 5.7 4 7M17 4C18.3 4.8 19.2 5.7 20 7M20 17C19.2 18.3 18.3 19.2 17 20M7 20C5.7 19.2 4.8 18.3 4 17',
    ),
  ],
  'white-dwarf': (p) => [
    round(12, 12, 3, p),
    path('M12 2.5L12 6M12 18L12 21.5M2.5 12L6 12M18 12L21.5 12'),
    dot(7, 7),
    dot(17, 7),
    dot(17, 17),
    dot(7, 17),
  ],
  protostar: () => [
    path('M12.5 6Q13.4 10.6 18 11.5Q13.4 12.4 12.5 17Q11.6 12.4 7 11.5Q11.6 10.6 12.5 6Z'),
    path('M7.15 7.65C8.5 4 12.5 2.5 16 4'),
    path('M18.5 6.5C21 9 21.5 13.5 20 16.5'),
    path('M17 18.5C14 21 9.5 21.5 6.5 19.5'),
    path('M4 16.5C3 14 3 11 4 8.5'),
    dot(7.5, 8),
    dot(17.5, 15),
  ],
  'accretion-disk': (p) => [
    round(12, 12, 2.5, p),
    path('M12 7C17.5 7 21.5 9.2 21.5 12S17.5 17 12 17S2.5 14.8 2.5 12C2.5 10 4.5 8.3 7.5 7.5'),
    path('M10.71 9.86C13.5 8.5 18 10 18 12S15.3 14.7 12 14.7S6.5 14 6 12.7'),
  ],
  'elliptical-galaxy': (p) => [
    round(12, 12, 1.5, p),
    path('M4.5 17.5C2.5 15.5 4.5 11 9 7.5S19 3 20.5 5S20 13 15.5 16.5S6.5 19.5 4.5 17.5Z'),
    path('M9 14.5C8 13.5 9 11.5 11 10S15 8 15.5 9S15.5 12 13.5 13.5S10 15.5 9 14.5Z'),
    dot(5, 6),
    dot(19, 18),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'dwarf-planet': P(6, ['orbit'], swing([1, 2], [10.5, 13], 20)),
  'ringed-gas-giant': P(3, ['tilt'], swing(ALL, [12, 12], 8)),
  'planet-moon-pair': P(4, ['orbit'], swing(1, [9.5, 14], 14)),
  'planet-cutaway': P(3, ['reveal'], pop(2, [12, 12], 0.2)),
  'red-giant-star': P(3, ['swell'], pop(ALL, [12, 12], 0.08)),
  'white-dwarf': P(6, ['twinkle'], pop(0, [12, 12], 0.2)),
  protostar: P(7, ['condense'], swing([1, 2, 3, 4], [12.5, 11.5], 25)),
  'accretion-disk': P(3, ['spin'], swing([1, 2], [12, 12], 10)),
  'elliptical-galaxy': P(5, ['drift'], swing([1, 2], [12, 12], 8)),
}
