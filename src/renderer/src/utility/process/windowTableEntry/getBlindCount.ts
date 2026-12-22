import { WindowMeasurement } from '@shared/types/Project.types'
import { BlindCount, Fit } from '@shared/types/WindowDisplay.types'

export function getBlindCount(fit: Fit, window: WindowMeasurement): BlindCount {
  if (window == null) throw new Error(`Window measurement is undefined`)

  const blindCount = fit === 'inside' ? window.blindCount : window.outsideBlindCount

  if (typeof blindCount === 'string') {
    if (blindCount.includes('dual')) {
      return 'dual'
    }
    throw new Error(`blind count is a string but not dual: ${blindCount}`)
  }

  if (blindCount === 1) return 'single'

  return 'butting'
}
