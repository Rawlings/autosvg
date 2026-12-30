// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'computer-worm': 'safety',
  'spyware-eye': 'safety',
  'ransomware-lock': 'safety',
  'firewall-wall': 'safety',
  honeypot: 'safety',
  'vulnerability-crack': 'safety',
  'incognito-mask': 'safety',
  'hacker-hood': 'safety',
  'data-shredder': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'computer-worm': () => [
    path(
      'M3 20.5C3 16 5 13 7.5 13S10.5 15.5 12 15.5S13.5 13 13.5 9.5A3.75 3.75 0 0 1 21 9.5C21 16.5 18.5 21 14 21C11.5 21 10.5 19 9 19S7.5 19.5 7.5 20.5Z',
    ),
    dot(16, 9),
    dot(18.5, 9),
    path('M15.74 6.07L14.5 3M18.8 6L20 3'),
    path('M8 13.04L8 19.12'),
  ],
  'spyware-eye': (p) => [
    rect(2.5, 3.5, 19, 14, R(2.5, p, 7)),
    path('M6 10.5C9 6 15 6 18 10.5C15 15 9 15 6 10.5Z'),
    round(12, 10.5, 1.5, p),
    path('M12 17.5L12 20.8'),
    path('M8 20.8L16 20.8'),
  ],
  'ransomware-lock': (p) => [
    rect(4.5, 10, 15, 11.5, R(3, p, 5.75)),
    path('M7.5 10L7.5 7.5A4.5 4.5 0 0 1 16.5 7.5L16.5 10'),
    path('M14 13.5L11.3 13.5C9.6 13.5 9.6 15.7 11.3 15.7L12.7 15.7C14.4 15.7 14.4 17.9 12.7 17.9L10 17.9'),
    path('M12 12.2L12 19.2'),
  ],
  'firewall-wall': (p) => [
    rect(3, 4.5, 18, 15, R(2, p, 7.5)),
    path('M3 9.5L21 9.5'),
    path('M3 14.5L21 14.5'),
    path('M12 4.5L12 9.5M8 9.5L8 14.5M16 9.5L16 14.5M12 14.5L12 19.5'),
  ],
  honeypot: (p) => [
    rect(6, 3, 12, 3.5, R(1.5, p, 1.75)),
    path('M7.5 6.5C4.5 8.5 3.5 11 3.5 14C3.5 18 6 21 8.5 21L15.5 21C18 21 20.5 18 20.5 14C20.5 11 19.5 8.5 16.5 6.5'),
    path(
      'M3.79 11.5L8 11.5L8 14A1.5 1.5 0 0 0 11 14L11 11.5L15.5 11.5L15.5 12.5A1.5 1.5 0 0 0 18.5 12.5L18.5 11.5L20.21 11.5',
    ),
  ],
  'vulnerability-crack': (p) => [
    path('M12 2.8L20 5.8L20 11.5C20 16.5 16.6 19.7 12 21.2C7.4 19.7 4 16.5 4 11.5L4 5.8Z'),
    pline(
      [
        [12, 2.8],
        [9.5, 8],
        [14, 11.5],
        [10, 15.5],
        [12, 18],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
  ],
  'incognito-mask': (p) => [
    path('M3 11L21 11'),
    path('M6 11L7.5 5Q8 3.5 9.5 4L12 5L14.5 4Q16 3.5 16.5 5L18 11'),
    round(7.5, 17, 3, p),
    round(16.5, 17, 3, p),
    path('M10.46 16.5Q12 15.5 13.54 16.5'),
  ],
  'hacker-hood': () => [
    path(
      'M3 21C3 18 4.5 16.5 7 15.5C5 13.5 4.5 11 5 8.5C5.7 5 8.5 2.8 12 2.8S18.3 5 19 8.5C19.5 11 19 13.5 17 15.5C19.5 16.5 21 18 21 21Z',
    ),
    path('M12 7C9.5 7 8.2 9 8.2 11.5S10.2 16 12 16S15.8 14 15.8 11.5S14.5 7 12 7Z'),
  ],
  'data-shredder': (p) => [
    path('M5.5 11L5.5 4.5A1.5 1.5 0 0 1 7 3L17 3A1.5 1.5 0 0 1 18.5 4.5L18.5 11'),
    path('M9 7h6'),
    rect(2.5, 11, 19, 4.5, R(1.5, p, 2.25)),
    path('M6 18L6 21.5M10 18L10 20M14 18L14 21.5M18 18L18 20'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'computer-worm': P(5, ['wriggle'], rattle(ALL, [12, 12], 0.8)),
  'spyware-eye': P(5, ['scan'], pop(2, [12, 10.5], 0.2)),
  'ransomware-lock': P(4, ['shake'], rattle(ALL, [12, 12.25], 0.8)),
  'firewall-wall': P(4, ['pulse'], pop(ALL, [12, 19.5], 0.05)),
  honeypot: P(3, ['wobble'], swing(ALL, [12, 21], 5)),
  'vulnerability-crack': P(2, ['shake'], rattle(ALL, [12, 12], 0.8)),
  'incognito-mask': P(5, ['peek'], lift([0, 1], [12, 7.44], 0.9)),
  'hacker-hood': P(2, ['lurk'], lift(ALL, [12, 21], 0.8)),
  'data-shredder': P(4, ['shred'], lift(3, [12, 18], -0.9)),
}
