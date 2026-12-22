import { WindowMeasurement } from '@shared/types/Project.types'
import { Fit } from '@shared/types/WindowDisplay.types'
import { getBlindCount } from '../windowTableEntry/getBlindCount'

export function getWindowWidth(fit: Fit, window: WindowMeasurement) {
  switch (fit) {
    case 'inside':
      return getWidthInside(fit, window)
    case 'outside':
      return getWidthOutside(fit, window)
    default:
      return undefined
  }
}

function getWidthInside(fit: Fit, window: WindowMeasurement) {
  if (!isValidWindowInside(window)) return undefined

  const blindCount = getBlindCount(fit, window)
  if (blindCount === 'single' || blindCount === 'dual') return [window.internalWidth]

  if (typeof window.blindLeftWidth === 'undefined') return undefined

  try {
    const leftWidth = parseInt(window.blindLeftWidth)
    return [leftWidth, window.internalWidth - leftWidth]
  } catch (error) {
    return undefined
  }
}

function isValidWindowInside(window: WindowMeasurement) {
  if (typeof window.internalWidth === 'undefined' || typeof window.blindCount === 'undefined')
    return false
  return true
}

function getWidthOutside(fit: Fit, window: WindowMeasurement) {
  if (!isValidWindowOutside(window)) return undefined

  const { internalWidth, blindLeft, blindRight } = window

  const outsideWidth = internalWidth + blindLeft + blindRight

  const blindCount = getBlindCount(fit, window)
  if (blindCount === 'single' || blindCount === 'dual') return [outsideWidth]

  try {
    const outsideBlindLeft = parseInt(window.outsideBlindLeftWidth)
    return [outsideBlindLeft, outsideWidth - outsideBlindLeft]
  } catch (error) {
    return undefined
  }
}

function isValidWindowOutside(window: WindowMeasurement) {
  if (
    typeof window.internalWidth === 'undefined' ||
    typeof window.blindLeft === 'undefined' ||
    typeof window.blindRight === 'undefined' ||
    typeof window.outsideBlindCount === 'undefined'
  ) {
    return false
  }

  return true
}
