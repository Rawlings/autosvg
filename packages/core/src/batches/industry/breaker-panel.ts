// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, lift, on, P, type PoseSpec, pop, press, ramp, swing, withStates } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'breaker-panel': 'industry',
  'circuit-breaker': 'industry',
  'residual-current-device': 'industry',
  contactor: 'industry',
  relay: 'industry',
  'terminal-block': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'breaker-panel': (p) => [
    rect(4, 2.5, 16, 19, R(2.5, p, 8)),
    rect(9.5, 5.5, 5, 3, R(0.5, p, 1.5)),
    path('M7 12L10 12'),
    path('M14 12L17 12'),
    path('M7 15L10 15'),
    path('M14 15L17 15'),
    path('M7 18L10 18'),
    path('M14 18L17 18'),
  ],
  'circuit-breaker': (p) => [
    rect(6, 4, 12, 16, R(2, p, 6)),
    rect(9.5, 8, 5, 8, R(1, p, 2.5)),
    path('M9.5 11L14.5 11'),
    path('M12 4L12 2.5'),
    path('M12 20L12 21.5'),
  ],
  'residual-current-device': (p) => [
    rect(3.5, 4.5, 17, 15, R(2, p, 7.5)),
    rect(6.5, 8, 4.5, 8, R(1, p, 2.25)),
    path('M6.5 11L11 11'),
    round(15.5, 10, 2, p),
    path('M14 15.5L17 15.5'),
    path('M8.5 4.5L8.5 2.5'),
    path('M15.5 4.5L15.5 2.5'),
    path('M12 19.5L12 21.5'),
  ],
  contactor: (p) => [
    rect(4.5, 6, 15, 12, R(2, p, 6)),
    rect(9, 10, 6, 4, R(1, p, 2)),
    path('M8 6L8 2.5'),
    path('M12 6L12 2.5'),
    path('M16 6L16 2.5'),
    path('M8 18L8 21.5'),
    path('M12 18L12 21.5'),
    path('M16 18L16 21.5'),
  ],
  relay: (p) => [
    rect(4.5, 3, 15, 14, R(2.5, p, 7)),
    path('M7.5 13C7.5 9 10.5 9 10.5 13C10.5 9 13.5 9 13.5 13'),
    path('M16.5 13L14.5 6.5'),
    path('M8 17L8 21.5'),
    path('M12 17L12 21.5'),
    path('M16 17L16 21.5'),
  ],
  'terminal-block': (p) => [
    rect(2.5, 7, 19, 10, R(2, p, 5)),
    path('M12 7L12 17'),
    round(7.5, 12, 2, p),
    round(17, 12, 2, p),
    path('M7.25 7L7.25 3.5'),
    path('M16.75 7L16.75 3.5'),
    path('M7.25 17L7.25 20.5'),
    path('M16.75 17L16.75 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'breaker-panel': P(8, ['flicker'], flicker([2, 3, 4, 5], [12, 13.5])),
  'circuit-breaker': withStates(P(5, ['press', 'off'], lift(2, [12, 11], 1), on(2, ramp(2, { x: 0, y: 2 }))), ['off']),
  'residual-current-device': P(8, ['press'], pop(3, [15.5, 10], 0.12)),
  contactor: P(8, ['press'], press(1, [12, 12], 0.8)),
  relay: P(6, ['flicker'], swing(2, [16.5, 13], 14)),
  'terminal-block': P(8, ['turn'], swing([2, 3], [12.25, 12], 30)),
}
