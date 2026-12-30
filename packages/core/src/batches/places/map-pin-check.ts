// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'map-pin-check': 'places',
  'map-pin-off-route': 'places',
  'dropped-pin': 'places',
  'pin-cluster': 'places',
  'route-waypoints': 'places',
  'start-finish-flags': 'places',
  'gps-crosshair': 'places',
  'street-map': 'places',
}

export const recipes: Record<string, Recipe> = {
  'map-pin-check': () => [
    path('M12 21.5C7.5 17.5 5 13.8 5 10C5 6.1 8.1 3 12 3S19 6.1 19 10C19 13.8 16.5 17.5 12 21.5Z'),
    path('M8.8 10L11 12.2L15.2 8'),
  ],
  'map-pin-off-route': (p) => [
    path('M16 15C13 12.3 11.5 10 11.5 7.8C11.5 5.2 13.5 3 16 3S20.5 5.2 20.5 7.8C20.5 10 19 12.3 16 15Z'),
    dot(16, 8),
    path('M6 21L6 4.41'),
    pline(
      [
        [3.5, 6.5],
        [6, 4],
        [8.5, 6.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M6 19C12 19 16 18.2 16 15'),
  ],
  'dropped-pin': (p) => [
    path('M12 17.5C8.5 14.5 6.5 11.7 6.5 8.5C6.5 5.5 9 3 12 3S17.5 5.5 17.5 8.5C17.5 11.7 15.5 14.5 12 17.5Z'),
    round(12, 8.5, 2, p),
    path('M7.5 17C5.5 17.5 4 18.3 4 19C4 20.4 7.6 21.5 12 21.5S20 20.4 20 19C20 18.3 18.5 17.5 16.5 17'),
  ],
  'pin-cluster': () => [
    path('M12 12C9.8 10 8.5 8.3 8.5 6.5C8.5 4.6 10.1 3 12 3S15.5 4.6 15.5 6.5C15.5 8.3 14.2 10 12 12Z'),
    path('M6.5 21C4.3 19 3 17.3 3 15.5C3 13.6 4.6 12 6.5 12S10 13.6 10 15.5C10 17.3 8.7 19 6.5 21Z'),
    path('M17.5 21C15.3 19 14 17.3 14 15.5C14 13.6 15.6 12 17.5 12S21 13.6 21 15.5C21 17.3 19.7 19 17.5 21Z'),
    dot(12, 6.5),
    dot(6.5, 15.5),
    dot(17.5, 15.5),
  ],
  'route-waypoints': (p) => [
    round(5.5, 18.5, 2.5, p),
    round(18.5, 5.5, 2.5, p),
    round(12, 12, 2, p),
    path('M8 18.5L16 18.5C20 18.5 20 12 16 12L14 12'),
    path('M10 12L8 12C4 12 4 5.5 8 5.5L16 5.5'),
  ],
  'start-finish-flags': () => [
    path('M4 21L4 3.5'),
    path('M4 3.5L10.5 6.75L4 10'),
    path('M13.5 21L13.5 3.5'),
    path('M13.5 3.5L21 3.5L21 10.5L13.5 10.5'),
    path('M17.25 3.5L17.25 10.5M13.5 7L21 7'),
  ],
  'gps-crosshair': (p) => [
    round(12, 12, 7, p),
    round(12, 12, 2.5, p),
    path('M12 2.5L12 5M12 19L12 21.5M2.5 12L5 12M19 12L21.5 12'),
  ],
  'street-map': (p) => [
    poly(
      [
        [3, 6],
        [9, 3.5],
        [15, 6],
        [21, 3.5],
        [21, 18],
        [15, 20.5],
        [9, 18],
        [3, 20.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M3 14l6-3 6 3 6-5'),
    path('M9 3.5L9 18'),
    path('M15 6L15 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'map-pin-check': P(2, ['drop'], lift(ALL, [12, 21.5], 1)),
  'map-pin-off-route': P(5, ['drift'], lift([0, 1], [16, 15], 1)),
  'dropped-pin': P(3, ['drop'], lift([0, 1], [12, 17.5], 1.2)),
  'pin-cluster': P(6, ['pop'], pop(ALL, [12, 12], 0.1)),
  'route-waypoints': P(5, ['travel'], ...stagger([0, 2, 1], { x: 0, y: -1 })),
  'start-finish-flags': P(5, ['wave'], swing(1, [4, 6.75], 6)),
  'gps-crosshair': P(3, ['lock'], pop(1, [12, 12], 0.2)),
  'street-map': P(4, ['unfold'], pop(ALL, [12, 12], 0.08)),
}
