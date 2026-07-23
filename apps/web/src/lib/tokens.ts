export const MODE_COLORS = {
  focus: '#6366f1',
  collaboration: '#22c55e',
  admin: '#f59e0b',
  urgence: '#ef4444',
} as const

export const MODE_COLORS_HOVER = {
  focus: '#4f46e5',
  collaboration: '#16a34a',
  admin: '#d97706',
  urgence: '#dc2626',
} as const

export const SURFACE = {
  base: '#0f1117',
  card: '#1e2333',
  elevated: '#252b3b',
  overlay: '#2d3348',
} as const

export const TEXT = {
  primary: '#f1f5f9',
  secondary: '#94a3b8',
  muted: '#64748b',
  inverse: '#0f1117',
} as const

export const BORDER = {
  default: '#2d3348',
  subtle: '#1e2333',
  strong: '#3d4460',
} as const

export type ModeColor = keyof typeof MODE_COLORS
