// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  surfboard: 'transport',
  paddleboard: 'transport',
  'ship-wheel': 'transport',
  oar: 'transport',
  paddle: 'transport',
  buoy: 'transport',
  porthole: 'transport',
  periscope: 'transport',
}

export const recipes: Record<string, Recipe> = {
  surfboard: () => [
    path('M12 2.5C15 5 16.5 8 16.5 11C16.5 14 15.8 16 15 17.5L12 15.8L9 17.5C8.2 16 7.5 14 7.5 11C7.5 8 9 5 12 2.5Z'),
    path('M7.87 8.43L16.46 12.21'),
    path('M7.6 11.3L16 15'),
    path('M3 20.5C4.5 19 6 19 7.5 20.5S10.5 22 12 20.5S15 19 16.5 20.5S19.5 22 21 20.5'),
  ],
  paddleboard: (p) => [
    round(11, 5, 2, p),
    path('M11 9.5L10.5 13.5M10.5 13.5L8.5 18.5M10.5 13.5L13 18.5M11 9.5L15.48 10.78'),
    path('M14 7.5L18.5 17.5'),
    path('M18.5 17.5C17.3 19 18.3 21 20 21.5C21 20 20.5 18 18.5 17.5Z'),
    path('M3.5 18.5L15 18.5C14 20.3 12.5 21 11 21L7 21C5.5 21 4 20.3 3.5 18.5Z'),
  ],
  'ship-wheel': (p) => [
    round(12, 12, 6, p),
    round(12, 12, 2, p),
    path('M12 2.5L12 10'),
    path('M12 14L12 21.5'),
    path('M3.8 7.3L10.3 11'),
    path('M13.7 13L20.2 16.7'),
    path('M3.8 16.7L10.3 13'),
    path('M13.7 11L20.2 7.3'),
  ],
  oar: () => [
    path('M4.25 4.25L14.5 14.5'),
    path('M13.5 13.5C15.5 12 18.5 13.5 20 17C20.5 18.5 20.5 20 20 20S18.5 20.5 17 20C13.5 18.5 12 15.5 13.5 13.5Z'),
    path('M3 5.5L5.5 3'),
  ],
  paddle: () => [
    path('M9 15L15 9'),
    path('M15 9C13.8 6 17 3 20 2.5C21 2.33 21.67 3 21.5 4C21 7 18 10.2 15 9z'),
    path('M9 15C10.2 18 7 21 4 21.5C3 21.67 2.33 21 2.5 20C3 17 6 13.8 9 15z'),
  ],
  buoy: (p) => [
    path('M7 16.5L9.5 6.5L14.5 6.5L17 16.5Z'),
    round(12, 4.5, 1.5, p),
    path('M8.3 11.5L15.7 11.5'),
    path('M3 19.5C4.5 18 6 18 7.5 19.5S10.5 21 12 19.5S15 18 16.5 19.5S19.5 21 21 19.5'),
  ],
  porthole: (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 6, p),
    path('M6 13C8 11.5 10 11.5 12 13C14 14.5 16 14.5 18 13'),
    dot(12, 4.5),
    dot(12, 20),
    dot(4.5, 12),
    dot(20, 12),
  ],
  periscope: (p) => [
    path('M9 20.41L9 6C9 4.3 10.3 3 12 3L17.5 3C18.6 3 19.5 3.9 19.5 5L19.5 9C19.5 9.6 19 10 18.5 10L14 10L14 19.5'),
    round(16, 6.5, 1.5, p),
    path('M9 14L14 14'),
    path('M3 19.5C4.5 18 6 18 7.5 19.5S10.5 21 12 19.5S15 18 16.5 19.5S19.5 21 21 19.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  surfboard: P(4, ['rock'], swing([0, 1, 2], [12, 16], 6)),
  paddleboard: P(5, ['row'], swing([2, 3], [14.5, 10.5], 8)),
  'ship-wheel': P(8, ['turn'], swing(ALL, [12, 12], 30)),
  oar: P(3, ['row'], swing(ALL, [11.69, 11.61], 10)),
  paddle: P(3, ['row'], swing(ALL, [12, 12], 10)),
  buoy: P(4, ['rock'], swing([0, 1, 2], [12, 16.5], 8)),
  porthole: P(7, ['pop'], pop(2, [12, 13], 0.1)),
  periscope: P(4, ['rise'], lift([0, 1, 2], [14.25, 20.41], 1)),
}
