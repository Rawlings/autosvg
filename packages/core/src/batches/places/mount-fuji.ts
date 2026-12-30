// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, pop, swing, wave } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'mount-fuji': 'places',
  'japanese-castle': 'places',
  'five-story-pagoda': 'places',
  merlion: 'places',
  'marina-hotel': 'places',
  'petronas-towers': 'places',
  'wat-arun': 'places',
  borobudur: 'places',
  'potala-palace': 'places',
  'gyeongbok-gate': 'places',
}

export const recipes: Record<string, Recipe> = {
  'mount-fuji': (p) => [
    path('M2 20C5.5 17 7.5 12.5 9.5 7.5L14.5 7.5C16.5 12.5 18.5 17 22 20Z'),
    path('M7.6 11.96L10 14L12 12L14 14L16.4 11.96'),
    round(19, 5, 2, p),
  ],
  'japanese-castle': () => [
    path('M9 7C10 6.5 11.2 5 12 3.5C12.8 5 14 6.5 15 7Z'),
    path('M6 11.5C7.5 11 8.3 10.2 8.8 9L15.2 9C15.7 10.2 16.5 11 18 11.5Z'),
    path('M3 16C4.5 15.5 5.5 14.5 6 13.5L18 13.5C18.5 14.5 19.5 15.5 21 16Z'),
    path('M10 7L10 9M14 7L14 9M8 11.5L8 13.5M16 11.5L16 13.5'),
    path('M6.5 16L4.5 21L19.5 21L17.5 16'),
    path('M12 21L12 18.5'),
  ],
  'five-story-pagoda': () => [
    path('M12 1.5L12 4.5'),
    path(
      'M8.5 6L12 4.5L15.5 6M7.5 9.5L10 8L14 8L16.5 9.5M6.5 13L10 11.5L14 11.5L17.5 13M5.5 16.5L10 15L14 15L18.5 16.5M4.5 20L10 18.5L14 18.5L19.5 20',
    ),
    path('M10 5.46L10 18.5M14 6L14 18.5'),
    path('M3 21.5L21 21.5'),
  ],
  merlion: (p) => [
    round(10, 7.5, 4.5, p),
    round(10, 7.5, 2, p),
    path('M7.61 11.32C6 15 7 18 11 19C14 19.7 16 18.5 16.5 16C17.5 16.5 19 16 20 14.5C20 17.5 18 21.5 12 21.5'),
    path('M13.66 10.12C13.5 13 14.5 14.5 16.5 16'),
    path('M11.79 8.39C16 7.5 20 9 22 14'),
    path('M3 21.5L15.72 21.5'),
  ],
  'marina-hotel': () => [
    path('M2 6.5C2 5 3 4 4 4L21 4L22 5C21 6 20 6.5 19 6.5Z'),
    path('M4 21L5 6.5L8 6.5L8 21M10.5 21L10.5 6.5L13.5 6.5L13.5 21M16 21L16 6.5L19 6.5L20 21'),
    path('M2 21L22 21'),
  ],
  'petronas-towers': () => [
    path('M5 21V9l1-1V6l1-1V4l1-2 1 2v1l1 1v2l1 1v12'),
    path('M13 21V9l1-1V6l1-1V4l1-2 1 2v1l1 1v2l1 1v12'),
    path('M11 12h2M11 14h2'),
    path('M3 21L21 21'),
  ],
  'wat-arun': () => [
    path('M12 2L12 4.5'),
    path('M10.5 16L11 8L12 4.5L13 8L13.5 16'),
    path('M4.5 18L4.5 13L6 10L7.5 13L7.5 18M16.5 18L16.5 13L18 10L19.5 13L19.5 18'),
    path('M3 21l1-3h16l1 3z'),
    path('M9 18L10.5 16L13.5 16L15 18'),
  ],
  borobudur: () => [
    path('M10 9c0-2 .8-3 2-3s2 1 2 3z'),
    path('M12 6L12 3.5'),
    path(
      'M4.5 13L4.5 12C4.5 10.5 5.2 10 6 10S7.5 10.5 7.5 12L7.5 13M16.5 13L16.5 12C16.5 10.5 17.2 10 18 10S19.5 10.5 19.5 12L19.5 13',
    ),
    path('M2 21v-4h2v-4h4V9h8v4h4v4h2v4z'),
    path('M11 21l1-12 1 12'),
  ],
  'potala-palace': () => [
    path('M2 20C5 19 7 17 8 15L16 15C17 17 19 19 22 20Z'),
    path('M3 16L3.8 7L8 7L8 15M21 16L20.2 7L16 7L16 15'),
    path('M8 15L8 4L16 4L16 15'),
    path('M10.5 7L10.51 7M13.5 7L13.51 7M10.5 10L10.51 10M13.5 10L13.51 10M5.8 10.5L5.81 10.5M18.2 10.5L18.21 10.5'),
    path('M9 20L15 15'),
  ],
  'gyeongbok-gate': (p) => [
    path('M3 7.5C4.5 7.5 5.5 6.5 6 4C8 4.8 16 4.8 18 4C18.5 6.5 19.5 7.5 21 7.5Z'),
    path('M6 7.5L6 11.5M18 7.5L18 11.5M10 7.5L10 11.5M14 7.5L14 11.5'),
    rect(3, 11.5, 18, 9, R(0.5, p, 4.5)),
    path('M9.5 20.5L9.5 17A2.5 2.5 0 0 1 14.5 17L14.5 20.5'),
    path('M2 20.5L22 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'mount-fuji': P(3, ['lift'], lift(2, [19, 5], 1)),
  'japanese-castle': P(6, ['lift'], lift(0, [12, 7], 0.8)),
  'five-story-pagoda': P(4, ['swing'], swing(0, [12, 4.5], 6)),
  merlion: P(6, ['bob'], on(4, [11.79, 11.07], wave(1, { n: 2, s: 0.1 }))),
  'marina-hotel': P(3, ['lift'], lift(0, [12, 5.25], 1)),
  'petronas-towers': P(4, ['lift'], lift([0, 1, 2], [12, 21], 1)),
  'wat-arun': P(5, ['lift'], lift([0, 1], [12, 16], 1)),
  borobudur: P(5, ['pop'], pop([0, 1], [12, 9], 0.12)),
  'potala-palace': P(5, ['lift'], lift(2, [12, 15], 0.8)),
  'gyeongbok-gate': P(5, ['pop'], pop(0, [12, 7.5], 0.08)),
}
