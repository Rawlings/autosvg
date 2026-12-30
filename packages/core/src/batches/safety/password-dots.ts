// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, stagger } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'password-dots': 'safety',
  'otp-token': 'safety',
  'hardware-key': 'safety',
  'face-recognition': 'safety',
  'fingerprint-card': 'safety',
  'retina-eye': 'safety',
  'encrypted-envelope': 'safety',
  'phishing-hook': 'safety',
  'malware-skull': 'safety',
  'trojan-horse': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'password-dots': (p) => [
    rect(2.5, 7.5, 19, 9, R(3, p, 4.5)),
    dot(7, 12),
    dot(10.5, 12),
    dot(14, 12),
    path('M17.5 9.5L17.5 14.5'),
  ],
  'otp-token': (p) => [rect(6, 3, 12, 18.5, R(5, p, 6)), rect(8.5, 6.5, 7, 5, R(1, p, 2.5)), round(12, 16.5, 2, p)],
  'hardware-key': (p) => [
    rect(7, 8, 10, 13.5, R(2.5, p, 5)),
    rect(9, 2.5, 6, 5.5, R(1, p, 2.75)),
    dot(12, 5),
    round(12, 14.5, 3, p),
  ],
  'face-recognition': () => [
    path(
      'M3 8L3 5.5C3 4.1 4.1 3 5.5 3L8 3M16 3L18.5 3C19.9 3 21 4.1 21 5.5L21 8M21 16L21 18.5C21 19.9 19.9 21 18.5 21L16 21M8 21L5.5 21C4.1 21 3 19.9 3 18.5L3 16',
    ),
    path('M9 9L9 10.5'),
    path('M15 9L15 10.5'),
    path('M8.5 15Q12 18 15.5 15'),
  ],
  'fingerprint-card': (p) => [
    rect(2.5, 4, 19, 16, R(3, p, 8)),
    path('M7 16L7 11.5A5 5 0 0 1 17 11.5C17 13.5 17.3 14.7 17.8 16'),
    path('M10.5 16.5C10.8 15 10.7 13 10.7 11.5A1.5 1.5 0 0 1 13.7 11.5C13.7 14 13.9 15.3 14.5 16.5'),
  ],
  'retina-eye': (p) => [
    path(
      'M3 7.5L3 5.5C3 4.1 4.1 3 5.5 3L8 3M16 3L18.5 3C19.9 3 21 4.1 21 5.5L21 7.5M21 16.5L21 18.5C21 19.9 19.9 21 18.5 21L16 21M8 21L5.5 21C4.1 21 3 19.9 3 18.5L3 16.5',
    ),
    path('M4.5 12C8.5 5.5 15.5 5.5 19.5 12C15.5 18.5 8.5 18.5 4.5 12Z'),
    round(12, 12, 2.5, p),
  ],
  'encrypted-envelope': (p) => [
    path('M11 16.5L4.5 16.5A2 2 0 0 1 2.5 14.5L2.5 5.5A2 2 0 0 1 4.5 3.5L18.5 3.5A2 2 0 0 1 20.5 5.5L20.5 9.5'),
    path('M2.6 4.87L11.5 11L20.4 4.87'),
    rect(14, 15, 7.5, 6, R(1.5, p, 3)),
    path('M15.5 15L15.5 14A2.25 2.25 0 0 1 20 14L20 15'),
  ],
  'phishing-hook': (p) => [
    path('M14 3L14 9A3.5 3.5 0 0 1 7 9L7 7.5L9 9.5'),
    rect(4, 14.5, 16, 7, R(1.5, p, 3.5)),
    path('M4.5 15L12 19L19.5 15'),
  ],
  'malware-skull': (p) => [
    path(
      'M12 3C7 3 3.5 6.5 3.5 11C3.5 13.5 4.8 15.3 6.5 16.3L6.5 19.5Q6.5 21 8 21L16 21Q17.5 21 17.5 19.5L17.5 16.3C19.2 15.3 20.5 13.5 20.5 11C20.5 6.5 17 3 12 3Z',
    ),
    round(8.5, 11.5, 2, p),
    round(15.5, 11.5, 2, p),
    path('M10 21L10 18'),
    path('M14 21L14 18'),
  ],
  'trojan-horse': (p) => [
    poly(
      [
        [3, 8.5],
        [8, 2.8],
        [11, 3.5],
        [12, 9.5],
        [20, 9.5],
        [20, 16],
        [7, 16],
        [8, 9],
        [5, 11],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    round(8.5, 18.5, 2.5, p),
    round(18, 18.5, 2.5, p),
    rect(13.5, 12, 4, 4, R(0.5, p, 2)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'password-dots': P(5, ['type'], ...stagger([1, 2, 3], { x: 0, y: -1.2 })),
  'otp-token': P(3, ['click'], press(2, [12, 16.5], 0.9)),
  'hardware-key': P(4, ['click'], press(3, [12, 14.5], 0.9)),
  'face-recognition': P(4, ['focus'], pop(0, [12, 12], 0.08)),
  'fingerprint-card': P(3, ['scan'], pop([1, 2], [12.4, 11.5], 0.08)),
  'retina-eye': P(3, ['scan'], pop(0, [12, 12], 0.08)),
  'encrypted-envelope': P(4, ['click'], press([2, 3], [17.75, 21], 0.9)),
  'phishing-hook': P(3, ['dip'], lift(0, [10.5, 3], -0.8)),
  'malware-skull': P(5, ['shake'], rattle(ALL, [12, 21], 0.8)),
  'trojan-horse': P(4, ['roll'], lift(ALL, [11.9, 21], 0.8)),
}
