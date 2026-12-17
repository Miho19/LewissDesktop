import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import { getKineticsRollerDimensionCost } from '@renderer/utility/process/tableEntry/kineticsRoller'
import { getFactoryDiscountPercentage, WHOLESALE_RATE_MAIN } from '@/utility/process/tableEntry'

const dimensionInput: {
  width: number
  height: number
  fabricMultiplier: number
  expected: number | undefined
}[] = [
  { width: 1200, height: 900, fabricMultiplier: 1, expected: 333.03 },
  { width: 1199, height: 900, fabricMultiplier: 1, expected: 333.03 },
  { width: 1101, height: 900, fabricMultiplier: 1, expected: 333.03 },
  { width: 1200, height: 899, fabricMultiplier: 1, expected: 333.03 },
  { width: 1200, height: 801, fabricMultiplier: 1, expected: 333.03 },
  { width: 1101, height: 801, fabricMultiplier: 1, expected: 333.03 },
  { width: 0, height: 900, fabricMultiplier: 1, expected: undefined },
  { width: -1, height: 900, fabricMultiplier: 1, expected: undefined },
  { width: 1200, height: -1, fabricMultiplier: 1, expected: undefined }
]

describe('getKineticsRollerDimensionCost', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics Blockout Roller Blind')

  it.each(dimensionInput)(
    "Given the dimensions ($width x $height) with multiplier '$fabricMultiplier' should return '$expected' ",
    ({ width, height, fabricMultiplier, expected }) => {
      const discount = 'none'
      const factoryDiscount = getFactoryDiscountPercentage(discount)

      const result = getKineticsRollerDimensionCost(
        width,
        height,
        fabricMultiplier,
        'none',
        pricingSchedule
      )

      if (typeof expected === 'undefined') {
        expect(result).toBeUndefined()
      } else {
        expect(result?.cost).toBeCloseTo(expected * WHOLESALE_RATE_MAIN)
        expect(result?.netPrice).toBeCloseTo(expected * WHOLESALE_RATE_MAIN * factoryDiscount)
      }
    }
  )
})
