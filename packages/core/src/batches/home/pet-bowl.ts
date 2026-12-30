// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pet-bowl': 'home',
  'pet-carrier': 'home',
  'pet-collar': 'home',
  aquarium: 'home',
  'bird-cage': 'home',
  'scratching-post': 'home',
  'litter-box': 'home',
}

export const recipes: Record<string, Recipe> = {
  'pet-bowl': (p) => [
    poly(
      [
        [5.5, 10],
        [18.5, 10],
        [21.5, 19],
        [2.5, 19],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7 10C5.8 7.5 8.3 5.8 10 6.8C10 4 14 4 14 6.8C15.7 5.8 18.2 7.5 17 10'),
    path(
      'M10 13.5L14 13.5C14.2 11.9 17 12.5 16 14.5C17 16.5 14.2 17.1 14 15.5L10 15.5C9.8 17.1 7 16.5 8 14.5C7 12.5 9.8 11.9 10 13.5Z',
    ),
  ],
  'pet-carrier': (p) => [
    path('M3 20L3 12.5C3 8.8 5.5 6.5 9 6.5L15 6.5C18.5 6.5 21 8.8 21 12.5L21 20Z'),
    path('M8.5 6.5L8.5 5.5C8.5 4.4 9.4 3.5 10.5 3.5L13.5 3.5C14.6 3.5 15.5 4.4 15.5 5.5L15.5 6.5'),
    pline(
      [
        [5.5, 20],
        [5.5, 10],
        [12.5, 10],
        [12.5, 20],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M7.8 10L7.8 20M10.2 10L10.2 20'),
    path('M15 11.5L18.5 11.5M15 14.5L18.5 14.5'),
  ],
  'pet-collar': (p) => [
    path('M3 7C3 4.5 7 2.5 12 2.5S21 4.5 21 7S17 11.5 12 11.5S3 9.5 3 7Z'),
    path('M3 7L3 11.5C3 14 7 16 12 16S21 14 21 11.5L21 7'),
    rect(8, 10.5, 5.5, 5.5, R(1, p, 2.75)),
    dot(15.5, 13.5),
    dot(18, 12.5),
    path(
      'M10.75 16L10.75 18.8M9.5 18.8L12 18.8C12.2 17.4 14.6 18 13.6 19.6C14.6 21.2 12.2 21.8 12 20.4L9.5 20.4C9.3 21.8 6.9 21.2 7.9 19.6C6.9 18 9.3 17.4 9.5 18.8Z',
    ),
  ],
  aquarium: (p) => [
    rect(3, 5, 18, 15, R(2, p, 7.5)),
    path('M3 9Q6 7.5 9 9T15 9T21 9'),
    path('M7 14.5C9 11.5 12.5 11.5 14.5 14.5C12.5 17.5 9 17.5 7 14.5Z'),
    path('M14.5 14.5L17 12.5L17 16.5Z'),
  ],
  'bird-cage': (p) => [
    path('M5 21L5 12.5C5 8.5 8 6 12 6S19 8.5 19 12.5L19 21'),
    path('M3 21L21 21'),
    path('M12 6L12 21'),
    path('M8.5 21L8.5 12.5C8.5 9.5 10 6.5 12 6C14 6.5 15.5 9.5 15.5 12.5L15.5 21'),
    round(12, 4.5, 1, p),
  ],
  'scratching-post': (p) => [
    rect(4, 3.5, 14, 3, R(1.5, p, 1.5)),
    rect(6.5, 6.5, 5, 12.5, 0),
    rect(3, 19, 18, 2.5, R(1, p, 1.25)),
    path('M6.5 11.5L11.5 10M6.5 15.5L11.5 14'),
    path('M16 6.5L16 12'),
    round(16, 14, 2, p),
  ],
  'litter-box': () => [
    path('M7 13L7 3.5L10.5 6.5C11.5 6.2 12.5 6.2 13.5 6.5L17 3.5L17 13'),
    dot(10, 10),
    dot(14, 10),
    path('M3 13L21 13L19.4 19.5C19.2 20.4 18.4 21 17.5 21L6.5 21C5.6 21 4.8 20.4 4.6 19.5Z'),
    path('M3.87 16.5L20.13 16.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pet-bowl': P(3, ['rattle'], rattle(ALL, [12, 19], 0.8)),
  'pet-carrier': P(5, ['carry'], swing(ALL, [12, 3.5], 6)),
  'pet-collar': P(6, ['jingle'], swing(5, [10.75, 16], 18)),
  aquarium: P(4, ['swim'], rattle([2, 3], [12, 14.5], 0.8)),
  'bird-cage': P(5, ['swing'], swing(ALL, [12, 3.5], 8)),
  'scratching-post': P(6, ['swing'], swing([4, 5], [16, 6.5], 20)),
  'litter-box': P(5, ['scoop'], lift([0, 1, 2], [12, 13], 1.5)),
}
