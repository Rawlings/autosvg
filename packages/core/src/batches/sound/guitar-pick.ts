// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'guitar-pick': 'sound',
  'sheet-music': 'sound',
  'treble-clef': 'sound',
  'bass-clef': 'sound',
  equalizer: 'sound',
  jukebox: 'sound',
  boombox: 'sound',
  soundbar: 'sound',
}

export const recipes: Record<string, Recipe> = {
  'guitar-pick': (p) => [
    path('M12 21C9.5 21 3.5 11.5 3.5 7.5C3.5 4.5 7 3 12 3S20.5 4.5 20.5 7.5C20.5 11.5 14.5 21 12 21Z'),
    round(10.5, 12, 2, p),
    path('M12.5 12L12.5 6.5C13 8 15.5 8 15.5 10'),
  ],
  'sheet-music': (p) => [
    rect(4, 2.5, 16, 19, R(2, p, 8)),
    path('M7.5 6.5L16.5 6.5'),
    round(8.5, 17, 2, p),
    round(14.5, 16, 2, p),
    path('M10.5 17V11L16.5 9.8V16'),
  ],
  'treble-clef': () => [
    path(
      'M13.5 18.5C13.5 14.5 10.5 6 10.5 4C10.5 3 11.5 2.5 12.2 2.5C13.5 2.5 14 4 14 5.3C14 8.8 7 10.8 7 14.8C7 17.8 9.5 19.3 12.2 19.3S17 17.6 17 15.3S15.4 11.5 13 11.5C11 11.5 9.5 12.8 9.5 14.5C9.5 15.7 10.3 16.5 11.3 16.7',
    ),
    path('M13.5 18.5C13.5 22 8.5 22.5 9 19.5'),
    dot(9.5, 19.5),
  ],
  'bass-clef': (p) => [
    path('M5 20C11 17.5 16 13.5 16 8.5C16 5.5 13.5 3.5 10.5 3.5S5.5 5.5 5.5 8.5'),
    round(7.5, 9, 2, p),
    dot(19, 7),
    dot(19, 11),
  ],
  equalizer: () => [
    path('M3 10L3 14'),
    path('M7.5 7L7.5 17'),
    path('M12 4L12 20'),
    path('M16.5 8L16.5 16'),
    path('M21 10L21 14'),
  ],
  jukebox: () => [
    path('M4 21.5L4 10C4 5.5 7.5 2.5 12 2.5S20 5.5 20 10L20 21.5Z'),
    path('M7.5 11.5L7.5 10C7.5 7.3 9.5 5.5 12 5.5S16.5 7.3 16.5 10L16.5 11.5Z'),
    path('M8 14.5L9.5 14.5M11.25 14.5L12.75 14.5M14.5 14.5L16 14.5'),
    path('M8.5 17.5L8.5 21.5M12 17.5L12 21.5M15.5 17.5L15.5 21.5'),
  ],
  boombox: (p) => [
    rect(2.5, 8, 19, 12, R(2.5, p, 6)),
    path('M7 8L7 5.5C7 4.7 7.7 4 8.5 4L15.5 4C16.3 4 17 4.7 17 5.5L17 8'),
    round(7.5, 14, 3, p),
    round(16.5, 14, 3, p),
    path('M11 11L13 11'),
  ],
  soundbar: (p) => [
    rect(2.5, 13.5, 19, 7, R(2.5, p, 3.5)),
    round(7, 17, 1.5, p),
    round(17.5, 17, 1.5, p),
    path('M10.75 16L10.75 18M13.25 16L13.25 18'),
    path('M8.5 9.5C10.5 7.5 13.5 7.5 15.5 9.5M6 6C9.5 2.7 14.5 2.7 18 6'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'guitar-pick': P(3, ['strum'], swing(ALL, [12, 12], 8)),
  'sheet-music': P(5, ['bob'], lift([2, 3, 4], [11.5, 14.4], 1)),
  'treble-clef': P(3, ['sway'], swing(ALL, [12, 11.98], 6)),
  'bass-clef': P(4, ['sway'], swing(ALL, [12.25, 11.75], 6)),
  equalizer: P(5, ['play'], pop([1, 2, 3], [12, 12], 0.08)),
  jukebox: P(4, ['thump'], pop(ALL, [12, 21.5], 0.05)),
  boombox: P(5, ['thump'], pop([2, 3], [12, 14], 0.08)),
  soundbar: P(5, ['thump'], pop(4, [12, 9.5], 0.12)),
}
