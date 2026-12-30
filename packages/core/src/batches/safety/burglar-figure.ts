// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'burglar-figure': 'safety',
  'slip-hazard-figure': 'safety',
  'broken-leg-cast': 'safety',
  'life-ring-hand': 'safety',
  'protective-hands': 'safety',
  'house-shield': 'safety',
  'car-shield': 'safety',
  'heart-shield': 'safety',
  'family-shield': 'safety',
  'travel-shield': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'burglar-figure': (p) => [
    path('M7.11 8.71C7 5.2 9.2 3 12 3S17 5.2 16.89 8.71'),
    rect(6, 8.5, 12, 4, R(2, p, 2)),
    path('M7.5 12.5c.5 2.3 2.3 3.8 4.5 3.8s4-1.5 4.5-3.8'),
    path('M4 21c.8-2.9 3.8-4.7 8-4.7s7.2 1.8 8 4.7'),
    dot(9.5, 10.5),
    dot(14.5, 10.5),
  ],
  'slip-hazard-figure': (p) => [
    round(6, 6.5, 2.5, p),
    pline(
      [
        [8.5, 9],
        [13, 12.5],
        [16, 7],
        [21, 5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [12.89, 11.97],
        [18, 11.5],
        [19.5, 15],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [10, 10.2],
        [9, 13.5],
        [5, 14.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M3 18.5L8.5 18.5'),
    path('M11 18.5C11 17.4 13.2 16.8 16 16.8S21 17.4 21 18.5S18.8 20.2 16 20.2S11 19.6 11 18.5Z'),
  ],
  'broken-leg-cast': () => [
    path(
      'M3 3.5L11.5 3.5C14.7 3.5 16 5.5 16 9L16 14.5L19.5 16.3C20.7 16.9 21.2 17.9 20.7 18.7C21.6 19.6 20.9 21 19.3 21L12.5 21C11 21 10 20 10 18.5L10 11.5C10 10.3 9.2 9.5 8 9.5L3 9.5',
    ),
    path('M10 13L16 10.5'),
    path('M10 17.5L16.2 14.6'),
    path('M16.8 14.97L16.8 21'),
  ],
  'life-ring-hand': (p) => [
    round(12, 8, 5.5, p),
    round(12, 8, 2, p),
    path('M13.41 6.59L15.9 4.1'),
    path('M10.59 6.59L8.1 4.1'),
    path('M13.41 9.41L15.9 11.9'),
    path('M10.59 9.41L8.1 11.9'),
    path('M3 16.5L6 15.7C7.5 15.4 9 16.5 11 16.5L13 16.5C14.8 16.5 14.8 19 13 19L9 19'),
    path('M13.83 18.76L19 16.5C20.5 15.9 21.6 17.6 20.3 18.5C18.5 19.7 17.3 21.5 15 21.5L10 21.5C8 21.5 6 20.7 4 20.5'),
  ],
  'protective-hands': () => [
    path('M11 20.5L11 15.5C11 14.5 10.6 13.7 10 13.1L7.5 10.6C6.5 9.7 5.3 11 6 12L8 14.5M7 20.5L7 17.5L3 13.5L3 5'),
    path(
      'M13 20.5L13 15.5C13 14.5 13.4 13.7 14 13.1L16.5 10.6C17.5 9.7 18.7 11 18 12L16 14.5M17 20.5L17 17.5L21 13.5L21 5',
    ),
    path('M12 9.5C10.2 8.3 8.5 6.9 8.5 5.2A1.8 1.8 0 0 1 12 4.5A1.8 1.8 0 0 1 15.5 5.2C15.5 6.9 13.8 8.3 12 9.5Z'),
  ],
  'house-shield': (p) => [
    path('M12 2.5L20 5.5L20 11C20 16 16.7 19.7 12 21.5C7.3 19.7 4 16 4 11L4 5.5Z'),
    pline(
      [
        [7.5, 11.5],
        [12, 7.5],
        [16.5, 11.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [9, 10.31],
        [9, 15.5],
        [15, 15.5],
        [15, 10.31],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 15.5L12 13'),
  ],
  'car-shield': (p) => [
    path('M12 2.5L20 5.5L20 11C20 16 16.7 19.7 12 21.5C7.3 19.7 4 16 4 11L4 5.5Z'),
    path('M8.5 11.5L10 8.5L14 8.5L15.5 11.5'),
    rect(7.5, 11.5, 9, 3.5, R(1.5, p, 1.75)),
    path('M9.5 15L9.5 16.5'),
    path('M14.5 15L14.5 16.5'),
  ],
  'heart-shield': () => [
    path('M12 2.5L20 5.5L20 11C20 16 16.7 19.7 12 21.5C7.3 19.7 4 16 4 11L4 5.5Z'),
    path(
      'M12 9.5C12.5 8.7 13.3 8.2 14.2 8.2C15.3 8.2 16 9.2 16 10.4C16 12.4 14 14 12 15.5C10 14 8 12.4 8 10.4C8 9.2 8.7 8.2 9.8 8.2C10.7 8.2 11.5 8.7 12 9.5Z',
    ),
  ],
  'family-shield': (p) => [
    path('M12 2.5L20 5.5L20 11C20 16 16.7 19.7 12 21.5C7.3 19.7 4 16 4 11L4 5.5Z'),
    round(9.5, 9.5, 2, p),
    path('M7 16L7 15.5C7 14.1 8.1 13 9.5 13S12 14.1 12 15.5L12 16'),
    round(15, 11.5, 1.5, p),
    path('M13.5 16C13.5 15.2 14.2 14.5 15 14.5S16.5 15.2 16.5 16'),
  ],
  'travel-shield': (p) => [
    path('M12 2.5L20 5.5L20 11C20 16 16.7 19.7 12 21.5C7.3 19.7 4 16 4 11L4 5.5Z'),
    poly(
      [
        [14.97, 6.62],
        [16.38, 8.03],
        [13.91, 10.79],
        [14.97, 15.38],
        [13.91, 16.44],
        [11.93, 12.77],
        [10.37, 14.32],
        [10.66, 16.3],
        [9.88, 17.08],
        [8.46, 14.54],
        [5.92, 13.12],
        [6.7, 12.34],
        [8.68, 12.63],
        [10.23, 11.07],
        [6.56, 9.09],
        [7.62, 8.03],
        [12.21, 9.09],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'burglar-figure': P(6, ['swing'], swing(ALL, [12, 21], 4)),
  'slip-hazard-figure': P(6, ['rattle'], rattle([0, 1, 2, 3], [12.25, 9.5], 1)),
  'broken-leg-cast': P(4, ['swing'], swing(ALL, [3, 3.5], 4)),
  'life-ring-hand': P(8, ['lift'], lift([0, 1, 2, 3, 4, 5], [12, 8], 1)),
  'protective-hands': P(3, ['pop'], pop(2, [12, 6.39], 0.12)),
  'house-shield': P(4, ['pop'], pop([1, 2, 3], [12, 11.67], 0.12)),
  'car-shield': P(5, ['rattle'], rattle([1, 2, 3, 4], [12, 12.5], 0.8)),
  'heart-shield': P(2, ['pop'], pop(1, [12, 11.85], 0.12)),
  'family-shield': P(5, ['pop'], pop([1, 2, 3, 4], [11.75, 11.75], 0.12)),
  'travel-shield': P(2, ['lift'], lift(1, [11.19, 11.81], 1)),
}
