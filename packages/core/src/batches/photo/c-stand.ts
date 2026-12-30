// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'c-stand': 'photo',
  sandbag: 'photo',
  'backdrop-roll': 'photo',
  'gaffer-tape': 'photo',
  'apple-box': 'photo',
  'cable-drum': 'photo',
  'monitor-hood': 'photo',
}

export const recipes: Record<string, Recipe> = {
  'c-stand': (p) => [
    path('M8 3.5L8 18.5'),
    path('M8 5.5L21 5.5'),
    round(8, 5.5, 2, p),
    path('M3 20.5L8 14.5'),
    path('M8 18.5L8 21'),
    path('M8 16.5L16 20.5'),
  ],
  sandbag: (p) => [
    rect(2.5, 12, 9.5, 6.5, R(3, p, 3.25)),
    rect(12, 12, 9.5, 6.5, R(3, p, 3.25)),
    rect(7, 5.5, 10, 6.5, R(3, p, 3.25)),
  ],
  'backdrop-roll': (p) => [
    rect(2.5, 3, 19, 4, R(2, p, 2)),
    path('M5 7L5 15C5 18 4.5 19.5 3 21L21 21C19.5 19.5 19 18 19 15L19 7'),
  ],
  'gaffer-tape': (p) => [round(11, 12, 8.5, p), round(11, 12, 3.5, p), path('M11 20.5L21.5 20.5L20 18.5')],
  'apple-box': (p) => [
    rect(3, 9, 14, 11, R(1, p, 5.5)),
    path('M3.29 9.29L7 4.5L21 4.5L16.71 9.29'),
    path('M21 4.5L21 15.5L16.71 19.71'),
    rect(7, 13, 6, 3, R(1.5, p, 1.5)),
  ],
  'cable-drum': (p) => [
    round(12, 12.5, 7.5, p),
    round(12, 12.5, 4, p),
    dot(11, 12.5),
    dot(13.5, 12.5),
    path('M8.5 5.8L8.5 2.5L15.5 2.5L15.5 5.8'),
    path('M6 21.5L7.84 18.74'),
    path('M18 21.5L16.16 18.74'),
  ],
  'monitor-hood': (p) => [
    rect(6, 8, 12, 9, R(1, p, 4.5)),
    path('M6.29 16.71L3 15L3 4L21 4L21 15L17.71 16.71'),
    path('M3 4L6.29 8.29'),
    path('M21 4L17.71 8.29'),
    path('M12 17L12 21'),
    path('M8 21L16 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'c-stand': P(6, ['tilt'], swing(1, [8, 5.5], -10)),
  sandbag: P(3, ['drop'], press(ALL, [12, 18.5], 1)),
  'backdrop-roll': P(2, ['unroll'], press(ALL, [12, 3], 1)),
  'gaffer-tape': P(3, ['roll'], swing([0, 1], [11, 12], 12)),
  'apple-box': P(4, ['thud'], press(ALL, [12, 20], 0.8)),
  'cable-drum': P(7, ['wind'], swing([1, 2, 3], [12, 12.5], 30)),
  'monitor-hood': P(6, ['shade'], press([1, 2, 3], [12, 4], 0.8)),
}
