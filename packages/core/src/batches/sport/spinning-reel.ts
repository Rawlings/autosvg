// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'spinning-reel': 'sport',
  'fly-reel': 'sport',
  'fishing-fly': 'sport',
  'spoon-lure': 'sport',
  crankbait: 'sport',
  'soft-worm-lure': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'spinning-reel': (p) => [
    path('M2.5 3.5L21.5 3.5M8 3.5L9.5 9.5M12 3.5L11 9.7'),
    path(
      'M6.5 12.5C6.5 10.5 8 9.5 10 9.5C11.5 9.5 12.5 10.5 13 11L13 15C12.5 15.5 11.5 16.5 10 16.5C8 16.5 6.5 14.5 6.5 12.5Z',
    ),
    path('M13 11L16.5 11M13 15L16.5 15'),
    rect(16.5, 9.5, 3, 7, R(1.3, p, 1.5)),
    path('M11.85 10.05C15 5.8 21.4 6.5 21.4 13S17 20 11.93 15.9'),
    path('M9.5 13L4.83 18.25'),
    round(4, 19.5, 1.5, p),
  ],
  'fly-reel': (p) => [
    round(12, 13, 8, p),
    path('M7.5 2.5L16.5 2.5M10 2.5L10 5.3M14 2.5L14 5.3'),
    round(12, 8.5, 1.5, p),
    round(8, 15.5, 1.5, p),
    round(14, 17, 1.5, p),
    round(12, 13, 1.5, p),
    path('M13.23 12.14L15.8 10.8'),
    round(17, 10, 1.5, p),
  ],
  'fishing-fly': (p) => [
    round(4.5, 12, 1.5, p),
    path('M6 12L15.5 12C18.5 12 20.5 14 20.5 16.5S18.3 21 15.8 21S11.5 19 11.5 17L13.5 18.3'),
    path('M9 12C9.5 7 14.5 3 21 3C20.5 8 15.5 12 9 12Z'),
    path('M9.5 12C10 15 14.5 15 15 12'),
    path('M8 12L5.5 16.5M9.62 12.46L8.5 17.5'),
  ],
  'spoon-lure': (p) => [
    round(19, 4.5, 2, p),
    path('M18 6C20.5 11 16.5 16.5 10 14.5C8 9.5 13 7 18 6Z'),
    path('M16 9.5C15.5 11 14.5 12 13 12.5'),
    path('M10 14.5L6 18.5'),
    path('M6 18.5C3.5 21 1.8 17.5 3.5 14.8L5 16'),
    path('M6 18.5C3.5 21 6.2 22.2 9 20.8L7.9 19.4'),
  ],
  crankbait: () => [
    path('M5 9C6.5 5.5 9 4 13 4.5S18 7.5 21 9C18 10.5 16.5 13 13 13.5S6.5 12.5 5 9Z'),
    path('M6.11 10.91L3 13.5C2.5 15.5 4.5 16.5 6 15L8 12.5'),
    dot(9, 8),
    path('M13 13.5L13 18C13 20.5 9.5 20.5 9.5 17.5'),
    path('M13 18C13 20.5 16.5 20.5 16.5 17.5'),
    path('M21 9L21 13C21 15.5 18.5 15.5 18.5 13'),
  ],
  'soft-worm-lure': () => [
    path(
      'M6 11.5C9.5 10 10 14.5 12 14.5C14.5 14.5 15 8.5 19.5 8.5C22 8.5 22 12 19.5 12C16.5 12 16 18 12 18C8.5 18 8 14 6 15C5 17.5 3 17 3 13.2S5 9 6 11.5Z',
    ),
    path('M9.6 12.48L8.06 15.72'),
    path('M12 14.5L12 18'),
    path('M14.62 12.08L16.7 14'),
    path('M17.12 9.19C16.5 6 14 4.8 11.5 6.5L13.5 7.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'spinning-reel': P(7, ['wind'], swing([5, 6], [9.5, 13], 20)),
  'fly-reel': P(8, ['wind'], swing([2, 3, 4, 5, 6, 7], [12, 13], 20)),
  'fishing-fly': P(5, ['flutter'], swing(2, [9, 12], 8)),
  'spoon-lure': P(6, ['wobble'], swing(ALL, [19.2, 4.6], 8)),
  crankbait: P(6, ['wobble'], swing(ALL, [11.96, 12.11], 6)),
  'soft-worm-lure': P(5, ['wriggle'], swing(ALL, [12.19, 11.86], 7)),
}
