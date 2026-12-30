// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'trail-map': 'places',
  'treasure-map': 'places',
  'floor-directory': 'places',
  'you-are-here': 'places',
  'contour-lines': 'places',
  'topographic-peak': 'places',
  'latitude-longitude-globe': 'places',
  'north-arrow': 'places',
  'scale-bar': 'places',
  'satellite-view': 'places',
}

export const recipes: Record<string, Recipe> = {
  'trail-map': (p) => [
    rect(3, 3.5, 18, 17, R(2.5, p, 8.5)),
    poly(
      [
        [6, 11.5],
        [9.5, 6.5],
        [13, 11.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M7 17C9.5 17 10.5 15 13 15S16 13.5 16 11.5S15.5 8.5 16.65 6.65'),
    dot(17, 7),
  ],
  'treasure-map': () => [
    path('M4 5C6.5 3.5 9 3.5 12 5S17.5 6.5 20 5L20 19C17.5 20.5 15 20.5 12 19S6.5 17.5 4 19Z'),
    path('M14 8.5L17.5 12'),
    path('M17.5 8.5L14 12'),
    dot(7, 15.5),
    path('M8.8 13.8L9.8 13'),
    path('M11.8 12.5L13 13'),
  ],
  'floor-directory': (p) => [
    rect(4.5, 3, 15, 14, R(2, p, 7)),
    dot(8, 7),
    dot(8, 10),
    dot(8, 13),
    path('M11 7h5M11 10h5M11 13h5'),
    path('M9 17v4M15 17v4'),
  ],
  'you-are-here': (p) => [
    path('M12 2.5L12 12.09'),
    pline(
      [
        [8, 8.5],
        [12, 12.5],
        [16, 8.5],
      ],
      [0, 1, 0],
      p,
    ),
    dot(12, 17.5),
    path('M8 14.5C5.5 15 4 16.2 4 17.5C4 19.5 7.6 21 12 21S20 19.5 20 17.5C20 16.2 18.5 15 16 14.5'),
  ],
  'contour-lines': () => [
    path('M3.5 9C4 4.5 9 3 12 5S17.5 6 19.5 8S21 14 19 16.5S16 21 12 20.5S8 17 5.5 15S3.2 12 3.5 9Z'),
    path('M7 9.5C7.5 7.5 9.5 7 11.5 8.5S15.5 9.5 16.5 11S16.5 14.5 15 15.5S13 17.5 11 17S9.5 15 8 13.5S6.7 11 7 9.5Z'),
    path('M10 11.5C10.5 10.5 11.5 10.8 12.5 11.5S14.3 12.5 13.8 13.5S12 14.3 11.3 13.5S9.6 12.5 10 11.5Z'),
  ],
  'topographic-peak': () => [
    path('M3 20L10.5 5Q12 2 13.5 5L21 20Z'),
    path('M7.5 11C9 11 9.5 12.5 12 12.5S15 11 16.5 11'),
    path('M5 16C7 16 8.5 17.5 12 17.5S17 16 19 16'),
  ],
  'latitude-longitude-globe': (p) => [
    round(12, 12, 9, p),
    path('M12 3C14.8 5.5 16 8.5 16 12S14.8 18.5 12 21C9.2 18.5 8 15.5 8 12S9.2 5.5 12 3Z'),
    path('M3 12L21 12'),
    path('M4.2 7.5L19.8 7.5'),
    path('M4.2 16.5L19.8 16.5'),
  ],
  'north-arrow': (p) => [
    path('M9.5 8L9.5 3L14.5 8L14.5 3'),
    poly(
      [
        [12, 10.5],
        [17.5, 21],
        [12, 18],
        [6.5, 21],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 11.09L12 18'),
  ],
  'scale-bar': () => [
    rect(3.5, 12.5, 17, 5, 0),
    path('M7.75 12.5L7.75 17.5M12 12.5L12 17.5M16.25 12.5L16.25 17.5'),
    path('M3.5 12.5L3.5 7.5M12 12.5L12 7.5M20.5 12.5L20.5 7.5'),
  ],
  'satellite-view': (p) => [
    rect(9.5, 3.5, 5, 6.5, R(1, p, 2.5)),
    rect(2.5, 4.5, 4, 4.5, R(0.5, p, 2)),
    rect(17.5, 4.5, 4, 4.5, R(0.5, p, 2)),
    path('M6.5 6.75L9.5 6.75M14.5 6.75L17.5 6.75'),
    path('M12 10L12 12.5'),
    path('M3 21C5 17.5 8.2 16 12 16S19 17.5 21 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'trail-map': P(4, ['trace'], pop(3, [17, 7], 0.3)),
  'treasure-map': P(6, ['unfurl'], pop([1, 2], [15.75, 10.25], 0.2)),
  'floor-directory': P(6, ['scan'], press(4, [13.5, 10], 0.8)),
  'you-are-here': P(4, ['point'], lift([0, 1], [12, 12.09], 1.2)),
  'contour-lines': P(3, ['ripple'], pop([1, 2], [11.85, 12.38], 0.12)),
  'topographic-peak': P(3, ['rise'], lift(ALL, [12, 20], 1)),
  'latitude-longitude-globe': P(5, ['spin'], swing(ALL, [12, 12], 8)),
  'north-arrow': P(3, ['point'], swing(ALL, [12, 11.64], 8)),
  'scale-bar': P(3, ['measure'], lift(ALL, [12, 17.5], 1)),
  'satellite-view': P(6, ['orbit'], lift([0, 1, 2, 3, 4], [12, 8], 1)),
}
