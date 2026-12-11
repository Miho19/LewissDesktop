import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import { getKineticsCellularSideChannelCost } from '@renderer/utility/process/tableEntry/kineticsCellular'
import { WHOLESALE_RATE_MAIN } from '@/utility/process/tableEntry'

const sideChannelInput: [number, string, number | undefined][] = [
  [0, 'None', undefined],
  [1200, ' ', undefined],
  [1200, '', undefined],
  [-1, 'Custom', undefined],
  [1200, 'anything', undefined],
  [1200, 'WhIte', 150],
  [1200, 'custom', 150 + 103],
  [1200, 'None', 0],
  [1200, 'cUsTom', 150 + 103]
]

describe('getKineticsCellularSideChannelCost', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics 10mm Cellular Blind')

  it.each(sideChannelInput)(
    "Given the height %i and side channel colour '%s' should return %s",
    (height, sideChannelColour, expected) => {
      const result = getKineticsCellularSideChannelCost(
        height,
        sideChannelColour,
        'none',
        pricingSchedule
      )

      if (typeof expected === 'undefined') {
        expect(result).toBeUndefined()
      } else {
        expect(result?.cost).toBeCloseTo(expected * WHOLESALE_RATE_MAIN)
      }
    }
  )
})
