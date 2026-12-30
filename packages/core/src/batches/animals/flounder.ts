// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  flounder: 'animals',
  monkfish: 'animals',
  swordfish: 'animals',
  catfish: 'animals',
  carp: 'animals',
  pike: 'animals',
  perch: 'animals',
  eel: 'animals',
  stingray: 'animals',
  squid: 'animals',
}

export const recipes: Record<string, Recipe> = {
  flounder: () => [
    path(
      'M3 12C5 6.5 9 4.5 12.5 5C15.5 5.5 17 8.5 18 10.5L21.5 8.5L21.5 15.5L18 13.5C17 15.5 15.5 18.5 12.5 19C9 19.5 5 17.5 3 12Z',
    ),
    dot(7.5, 9),
    dot(10, 8),
    path('M7 13c3 2 7 0 11-1'),
  ],
  monkfish: (p) => [
    path(
      'M2.5 12C5 9 9 8.5 12 9.5C15 10.5 16.5 12 18.5 12.5L21.5 10.5L21.5 18.5L18.5 16.5C16 18.5 12 21 8 21C5.5 21 4 20 3 18.5L9 16Z',
    ),
    path('M6.95 9.28C6 6 7 4 10 4.5'),
    round(11.5, 5, 1.5, p),
    dot(10, 12.5),
    path('M4.63 17.82L6 18L6.5 16.5L7.79 16.5'),
  ],
  swordfish: () => [
    path(
      'M2.5 10.5L8.5 11.5C10.5 9.5 15 9.5 18.5 13.5L21.5 9.5C20.5 12.5 20.5 16 21.5 19L18.5 15C16 18 12 19 9 17C7.5 16 6.5 14 7 13Z',
    ),
    path('M11 10.3C12 7 13.5 5.5 17 5C15.5 7 15.5 9 15.5 11'),
    dot(11, 13.5),
  ],
  catfish: () => [
    path(
      'M3.5 11C6 7.5 10 8 13 9.5C15 10.5 16.5 11 18 11.5L21.5 9L21.5 17L18 14.5C15 15.5 12 17 8 16.5C5 16 2.5 14 3.5 11Z',
    ),
    path('M3.35 13.03C2.5 15.5 3 18 5.5 20'),
    path('M7 16.3C7.5 18.5 9 20 11.5 20'),
    path('M3.5 11C2.5 8.5 3.5 6 6 5'),
    path('M11 8.8C12 6 14 6 15 10.5'),
    dot(7, 11.5),
  ],
  carp: () => [
    path(
      'M2.5 13.5C4 8.5 8 7 11.5 7C15 7.5 16.5 10.5 18 11.5L21.5 8.5C21 11.5 21 15.5 21.5 18.5L18 15C16.5 17 14 19 10.5 19C6.5 19 4 17 2.5 13.5Z',
    ),
    path('M3.19 14.89L3.5 18.5'),
    dot(6.5, 12),
    path('M9.5 10C11 11 11 12.5 9.5 13.5M12.5 11.5C14 12.5 14 14 12.5 15M9.5 13.5C11 14.5 11 16 9.5 17'),
    path('M9 7.2C10.5 3.5 15 4 16 9.5'),
  ],
  pike: () => [
    path('M2.5 13L6 11C10 9.5 14 9.5 18.5 11.5L21.5 9C20.5 11.5 20.5 13.5 21.5 16.5L18.5 14C14 15.5 9 16 6 15L2.5 13Z'),
    path('M2.5 13L8.5 13'),
    path('M13.47 10.05L17.5 7.5L17.5 11.04'),
    path('M13.5 15.2L17.5 17.5L17.5 14.33'),
    dot(7, 12),
  ],
  perch: () => [
    path(
      'M2.5 13.5C5 9 9 8.5 12.5 9C15 9.5 16.5 11.5 18 12L21.5 9.5L21.5 18.5L18 16C15 18 11.5 19 8 18C5.5 17 3.5 15.5 2.5 13.5Z',
    ),
    path('M6.87 9.47L8.5 5.5L11 7L13.5 5L15.4 10.34'),
    path('M9.99 8.85L8.96 18.22'),
    path('M13.57 9.32L12.54 18.25'),
    dot(6, 13),
  ],
  eel: () => [
    path(
      'M4 5.5C10 2.5 15 5.5 14 9.5S6 13.5 7 17S15 22.5 21 18.5C19 18.5 17 18.5 16 17.5S10 17.5 10 16S19 13.5 19.5 9S12 1.5 4.5 3.5C3 4 2.5 6.5 4 5.5Z',
    ),
    dot(6, 4.5),
  ],
  stingray: () => [
    path('M12 3C14 6 17 9 21.5 10C18 14 15 15.5 12 16C9 15.5 6 14 2.5 10C7 9 10 6 12 3Z'),
    path('M12 16C12 19 13.5 21 17.5 21'),
    dot(10.5, 8),
    dot(13.5, 8),
  ],
  squid: () => [
    path('M12 2.5C14.5 4.5 15.5 7.5 15.5 11L15.5 14L8.5 14L8.5 11C8.5 7.5 9.5 4.5 12 2.5Z'),
    path('M8.75 8L5 10.5L8.5 11.5M15.25 8L19 10.5L15.5 11.5'),
    path(
      'M9.5 14C9.5 17 8 20 5.5 21M14.5 14C14.5 17 16 20 18.5 21M11 14C11.5 17 10.5 19 11 21.5M13 14C12.5 17 13.5 19 13 21.5',
    ),
    dot(10.5, 11.5),
    dot(13.5, 11.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  flounder: P(4, ['swing'], swing(ALL, [12.25, 12], 6)),
  monkfish: P(5, ['swing'], swing([1, 2], [7, 9.5], 12)),
  swordfish: P(3, ['swing'], swing(ALL, [12, 12], 6)),
  catfish: P(6, ['swing'], swing(ALL, [2.97, 12.5], 6)),
  carp: P(5, ['swing'], swing(ALL, [2.5, 11.91], 6)),
  pike: P(5, ['swing'], swing(ALL, [2.5, 12.5], 5)),
  perch: P(5, ['swing'], swing(ALL, [2.5, 11.75], 6)),
  eel: P(2, ['swing'], swing(ALL, [12.05, 11.79], 7)),
  stingray: P(4, ['swing'], swing(1, [12, 16], 12)),
  squid: P(5, ['swing'], swing(2, [12, 14], 6)),
}
