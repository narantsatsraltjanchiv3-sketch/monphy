export type AnimParam = {
  name: string
  label: string
  min: number
  max: number
  step: number
  value: number
  unit: string
}

/** Validate the slider list the (untrusted) animation reports. */
export function cleanParams(raw: unknown): AnimParam[] {
  if (!Array.isArray(raw)) return []
  return raw
    .slice(0, 6)
    .map((p) => p as Partial<AnimParam>)
    .filter(
      (p) =>
        typeof p.name === 'string' &&
        Number.isFinite(p.min) &&
        Number.isFinite(p.max) &&
        (p.max as number) > (p.min as number),
    )
    .map((p) => {
      const min = p.min as number
      const max = p.max as number
      const step =
        Number.isFinite(p.step) && (p.step as number) > 0 ? (p.step as number) : (max - min) / 100
      const value = Number.isFinite(p.value) ? Math.min(max, Math.max(min, p.value as number)) : min
      return {
        name: String(p.name).slice(0, 40),
        label: String(p.label ?? p.name).slice(0, 60),
        unit: String(p.unit ?? '').slice(0, 12),
        min,
        max,
        step,
        value,
      }
    })
}
