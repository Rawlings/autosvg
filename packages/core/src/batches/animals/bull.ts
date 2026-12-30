// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  bull: 'animals',
  piglet: 'animals',
  lamb: 'animals',
  ram: 'animals',
  mule: 'animals',
  ox: 'animals',
  'water-buffalo': 'animals',
}

export const recipes: Record<string, Recipe> = {
  bull: (p) => [
    path('M9 7.5L15 7.5C16.1 7.5 17 8.4 16.8 9.5L15.5 14.5L8.5 14.5L7.2 9.5C7 8.4 7.9 7.5 9 7.5Z'),
    rect(8, 14.5, 8, 4.5, R(2.2, p, 2.25)),
    path(
      'M7.9 7.85C5 8.5 2.5 6.5 3.5 2.5C4 5.5 6 6 9.5 7.5M16.1 7.85C19.1 8.35 21.6 6.35 20.6 2.35C20.1 5.35 18.1 5.85 14.6 7.5',
    ),
    path('M10.5 19C9.5 20.5 10.5 21.5 12 21.5S14.5 20.5 13.5 19'),
    dot(10, 11),
    dot(14, 11),
  ],
  piglet: () => [
    path(
      'M7 9C9 6.5 13 6 16 7.5C18.5 8.7 19.5 11 19 13.5C18.5 16 16 17.5 12.5 17.5S6 16.5 5.5 14.5L3 14.5L3 10.5L5.5 10.5C5.8 9.8 6.3 9.5 7 9Z',
    ),
    path('M9.27 7.28L9 4.5L13.03 6.68'),
    path('M9 17.1L9 20.5M15.5 17L15.5 20.5'),
    path('M19 11C21.5 11.5 22 9 20.5 8.5S18.5 10 20.5 10.5'),
    dot(8.5, 11.5),
  ],
  lamb: () => [
    path('M8 9.5C6 9 6 6 8.5 6C8.5 3.5 11.5 3 12 5C12.5 3 15.5 3.5 15.5 6C18 6 18 9 16 9.5C15 11 9 11 8 9.5Z'),
    path('M8.5 10C8 15 9 20 12 20S16 15 15.5 10'),
    path('M8.5 11C6.5 10 3.5 11 2.5 13.5C5 14.5 7.5 14 8.39 13'),
    path('M15.5 11C17.5 10 20.5 11 21.5 13.5C19 14.5 16.5 14 15.61 13'),
    dot(10.5, 13),
    dot(13.5, 13),
  ],
  ram: () => [
    path('M9.5 6L14.5 6L14 17C13.9 19 13.2 20 12 20S10.1 19 10 17Z'),
    path('M9.5 6C6 2.5 2.5 5 2.5 9S4.5 15 6.5 14S8 10.5 6 10.5'),
    path('M14.5 6C18 2.5 21.5 5 21.5 9S19.5 15 17.5 14S16 10.5 18 10.5'),
    path('M10 17.04L12 17.8L14 17.04'),
    dot(11, 10),
    dot(13, 10),
  ],
  mule: (p) => [
    path('M9 9L15 9C16.1 9 16.8 9.9 16.7 11L16 15.5L8 15.5L7.3 11C7.2 9.9 7.9 9 9 9Z'),
    rect(7.5, 15.5, 9, 5.5, R(2.5, p, 2.75)),
    path('M8.5 9C6.5 7 5.5 4.5 5.5 2.5C8 3.5 10 6 10.5 9M15.5 9C17.5 7 18.5 4.5 18.5 2.5C16 3.5 14 6 13.5 9'),
    path('M10.5 9L11 6.5L12 8L13 6.5L13.5 9'),
    dot(10, 12.5),
    dot(14, 12.5),
  ],
  ox: (p) => [
    path('M9 7L15 7C16.1 7 17 7.9 16.8 9L15.5 13L8.5 13L7.2 9C7 7.9 7.9 7 9 7Z'),
    rect(8.5, 13, 7, 4, R(2, p, 2)),
    path('M9 7C6 8.5 3 7 2.5 3.5M15 7C18 8.5 21 7 21.5 3.5'),
    rect(2.5, 17, 19, 3.5, R(1.75, p, 1.75)),
    dot(10.5, 10),
    dot(13.5, 10),
  ],
  'water-buffalo': (p) => [
    path('M9 9L15 9C16.1 9 17 9.9 16.8 11L15.5 16L8.5 16L7.2 11C7 9.9 7.9 9 9 9Z'),
    rect(8, 16, 8, 5, R(2.5, p, 2.5)),
    path('M9.5 9C5 9 2.5 6.5 2.5 2.5C4 5.5 8 5.5 12 7C16 5.5 20 5.5 21.5 2.5C21.5 6.5 19 9 14.5 9'),
    path(
      'M7.4 11.77C5.5 11 3.5 11.5 3 13C4.5 14.2 6.5 14 7.8 13M16.7 11.8C18.5 11 20.5 11.5 21 13C19.5 14.2 17.5 14 16.2 13',
    ),
    dot(10, 12.5),
    dot(14, 12.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  bull: P(6, ['press'], press(ALL, [12.05, 21.5], 1)),
  piglet: P(5, ['bounce'], lift(ALL, [12.17, 20.5], 1)),
  lamb: P(6, ['swing'], swing(ALL, [12, 20.5], 4)),
  ram: P(6, ['press'], press(ALL, [12, 20], 1)),
  mule: P(6, ['swing'], swing([2, 3], [12, 9], 8)),
  ox: P(6, ['press'], press(ALL, [12, 20.5], 1)),
  'water-buffalo': P(6, ['press'], press(ALL, [12, 21], 1)),
}
