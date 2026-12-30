// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, stagger, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  astronaut: 'learning',
  'planet-ringed': 'learning',
  comet: 'learning',
  galaxy: 'learning',
}

export const recipes: Record<string, Recipe> = {
  astronaut: (p) => [
    rect(6, 2.5, 12, 11, R(5.5, p, 5.5)),
    rect(8.5, 5.5, 7, 5, R(2.5, p, 2.5)),
    path('M7 14C4.5 15 3.5 17.5 3.5 21.5L20.5 21.5C20.5 17.5 19.5 15 17 14'),
    rect(10, 16.5, 4, 5, R(1, p, 2)),
  ],
  'planet-ringed': (p) => [
    round(12, 12, 6, p),
    path('M6.5 9.5C1 9.5 2.7 13 10 15.5S22.5 17.5 21 14.5C20.5 13.7 19.3 13 18 12.21'),
  ],
  comet: (p) => [round(15.5, 15.5, 5, p), path('M3 3L11.74 12.21'), path('M10 3L15 10.5'), path('M3 10L10.5 15')],
  galaxy: (p) => [
    round(12, 12, 2.5, p),
    path('M12 9.5C16 6.5 22 9.5 21 15.5'),
    path('M12 14.5C8 17.5 2 14.5 3 8.5'),
    path('M14.5 12C16.5 15.5 13.5 21 7.5 20.5'),
    path('M9.5 12C7.5 8.5 10.5 3 16.5 3.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  astronaut: P(4, ['swing'], swing(ALL, [12, 21.5], 6)),
  'planet-ringed': P(2, ['swing'], swing(ALL, [12.26, 12], 8)),
  comet: P(4, ['stagger'], ...stagger([1, 2, 3], { x: 1, y: 1 })),
  galaxy: P(5, ['swing'], swing(ALL, [12, 12], 25)),
}
