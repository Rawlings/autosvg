// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'kvm-console': 'computing',
  'console-cable': 'computing',
}

export const recipes: Record<string, Recipe> = {
  'kvm-console': (p) => [
    rect(5, 3, 14, 10, R(2, p, 5)),
    poly(
      [
        [5, 15],
        [19, 15],
        [21.5, 21],
        [2.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7 18L17 18'),
    path('M12 13v2'),
  ],
  'console-cable': (p) => [
    poly(
      [
        [3, 3.5],
        [13, 3.5],
        [11.5, 9.5],
        [4.5, 9.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    dot(6.5, 6.5),
    dot(9.5, 6.5),
    rect(13.5, 14.5, 8, 7, R(1, p, 3.5)),
    path('M8 9.5C8 14.5 17.5 9.5 17.5 14.5'),
    path('M15.5 21.5V19M17.5 21.5V19M19.5 21.5V19'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'kvm-console': P(4, ['lift'], lift([0, 3], [12, 15], 0.9)),
  'console-cable': P(6, ['plug'], lift([3, 5], [17.5, 18], 0.9)),
}
