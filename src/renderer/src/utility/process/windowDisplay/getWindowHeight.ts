import { WindowMeasurement } from '@shared/types/Project.types'
import { Fit } from '@shared/types/WindowDisplay.types'

export function getWindowHeight(fit: Fit, window: WindowMeasurement) {
  switch (fit) {
    case 'inside':
      return getInsideHeight(fit, window)
    case 'outside':
      return getOutsideHeight(fit, window)
    default:
      return undefined
  }
}

function getInsideHeight(_fit: Fit, window: WindowMeasurement) {
  if (!isInsideHeightMeasurementsValid(window)) return undefined
  const { internalHeightL, internalHeightR } = window
  return Math.max(internalHeightL, internalHeightR)
}

function isInsideHeightMeasurementsValid(window: WindowMeasurement) {
  const { internalHeightL, internalHeightR } = window

  if (typeof internalHeightL === 'undefined' || typeof internalHeightR === 'undefined') return false

  return true
}

function getOutsideHeight(_fit: Fit, window: WindowMeasurement): number | undefined {
  const insideHeight = getInsideHeight(_fit, window)
  if (typeof insideHeight === 'undefined') return undefined

  const { blindAbove, blindUnderhang } = window
  if (typeof blindAbove === 'undefined' || typeof blindUnderhang === 'undefined') return undefined

  return insideHeight + blindAbove + blindUnderhang
}
