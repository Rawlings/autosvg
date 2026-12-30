// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'aeration-basin': 'energy',
  'chlorine-dosing-pump': 'energy',
  'uv-reactor': 'energy',
  'desalination-unit': 'energy',
  'lift-station': 'energy',
  'storm-drain': 'energy',
  'fire-standpipe': 'energy',
  'valve-box': 'energy',
  'curb-stop-key': 'energy',
}

export const recipes: Record<string, Recipe> = {
  'aeration-basin': (p) => [
    path('M3 7L3 17.5C3 18.9 4.1 20 5.5 20L18.5 20C19.9 20 21 18.9 21 17.5L21 7'),
    path('M3 9.5L21 9.5'),
    pline(
      [
        [16, 3],
        [16, 16.5],
        [7, 16.5],
      ],
      [0, 1.5, 0],
      p,
    ),
    round(8, 13, 1, p),
    round(12, 12.5, 1, p),
    path('M13.5 3L18.5 3'),
  ],
  'chlorine-dosing-pump': (p) => [
    rect(3, 11, 10, 9, R(2, p, 4.5)),
    round(8, 15.5, 2, p),
    rect(13, 13.5, 4, 4, R(1, p, 2)),
    pline(
      [
        [15, 13.5],
        [15, 6],
        [21.5, 6],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [15, 17.5],
        [15, 20],
        [21.5, 20],
      ],
      [0, 1, 0],
      p,
    ),
    path('M6 3C7.3 4.8 8 5.8 8 6.8A2 2 0 0 1 4 6.8C4 5.8 4.7 4.8 6 3Z'),
  ],
  'uv-reactor': (p) => [
    rect(2.5, 7, 19, 10, R(3, p, 5)),
    path('M7 12L17 12'),
    path('M6 7L6 3'),
    path('M18 17L18 21'),
    path('M8 4.5L9 3'),
    path('M12 4L12 2.5'),
    path('M16 4.5L15 3'),
  ],
  'desalination-unit': (p) => [
    path('M16 3.5C18.5 6.5 20 8.7 20 11A4 4 0 0 1 12 11C12 8.7 13.5 6.5 16 3.5Z'),
    rect(3, 5, 4, 4, R(0.5, p, 2)),
    rect(4.5, 12, 3, 3, R(0.5, p, 1.5)),
    path('M2.5 19.5C4.1 18.2 5.7 18.2 7.3 19.5S10.4 20.8 12 19.5S15.2 18.2 16.8 19.5S19.9 20.8 21.5 19.5'),
  ],
  'lift-station': (p) => [
    path('M2.5 7L21.5 7'),
    path('M6 7L6 20.5L18 20.5L18 7'),
    round(12, 16, 2, p),
    path('M12 14L12 3.5L20 3.5'),
    path('M10 10.5L14 10.5'),
  ],
  'storm-drain': (p) => [
    rect(3, 12.5, 18, 8, R(2, p, 4)),
    path('M7.5 12.5L7.5 20.5'),
    path('M12 12.5L12 20.5'),
    path('M16.5 12.5L16.5 20.5'),
    path('M12 4C13.5 6 14.2 7 14.2 8A2.2 2.2 0 0 1 9.8 8C9.8 7 10.5 6 12 4Z'),
  ],
  'fire-standpipe': (p) => [
    path('M9 21V8a3 3 0 0 1 6 0v13'),
    path('M6 21L18 21'),
    rect(5, 10, 4, 4, R(1, p, 2)),
    rect(15, 10, 4, 4, R(1, p, 2)),
    path('M9 16.5L15 16.5'),
    path('M12 5L12 3'),
  ],
  'valve-box': (p) => [
    path('M2.5 6L7 6'),
    path('M17 6L21.5 6'),
    rect(7, 4.5, 10, 3, R(1, p, 1.5)),
    path('M8.5 7.5L7.5 16.5L16.5 16.5L15.5 7.5'),
    path('M12 10L12 16.5'),
    path('M9.5 10L14.5 10'),
    path('M3 19.5L21 19.5'),
  ],
  'curb-stop-key': () => [
    path('M7 3.5L17 3.5'),
    path('M12 3.5L12 18'),
    path('M9.5 21L9.5 18.5C9.5 17.1 10.6 16 12 16S14.5 17.1 14.5 18.5L14.5 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'aeration-basin': P(6, ['bubble'], lift([3, 4], [10, 12.75], 1.2)),
  'chlorine-dosing-pump': P(6, ['dose'], lift(5, [6, 8.8], 1)),
  'uv-reactor': P(7, ['glow'], pop([4, 5, 6], [12, 7], 0.2)),
  'desalination-unit': P(4, ['purify'], lift(0, [16, 15], 1), pop([1, 2], [5.25, 10], 0.12)),
  'lift-station': P(5, ['pump'], press(2, [12, 16], 1), lift(4, [12, 10.5], 1)),
  'storm-drain': P(5, ['drip'], lift(4, [12, 10.2], 1.2)),
  'fire-standpipe': P(6, ['flow'], press([2, 3], [12, 12], 1)),
  'valve-box': P(7, ['lift'], lift(2, [12, 6], 1.5)),
  'curb-stop-key': P(3, ['turn'], swing(ALL, [12, 3.5], 8)),
}
