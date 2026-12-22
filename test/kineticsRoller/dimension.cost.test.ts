import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import { getKineticsRollerDimensionCost } from '@renderer/utility/process/tableEntry/kineticsRoller'
import {
  getFactoryDiscountPercentage,
  WHOLESALE_RATE_MAIN
} from '@/utility/process/tableEntry/getProjectFileTableEntryList'
import { FactoryDiscount } from '@shared/types/process/Discount.types'

const dimensionInput: {
  width: number
  height: number
  fabricMultiplier: number
  discount: FactoryDiscount
  expected: number | undefined
}[] = [
  { width: 1200, height: 900, fabricMultiplier: 1, discount: 'none', expected: 333.03 },
  { width: 1199, height: 900, fabricMultiplier: 1, discount: 'none', expected: 333.03 },
  { width: 1101, height: 900, fabricMultiplier: 1, discount: 'none', expected: 333.03 },
  { width: 1200, height: 899, fabricMultiplier: 1, discount: 'none', expected: 333.03 },
  { width: 1200, height: 801, fabricMultiplier: 1, discount: 'none', expected: 333.03 },
  { width: 1101, height: 801, fabricMultiplier: 1, discount: 'none', expected: 333.03 },
  { width: 0, height: 900, fabricMultiplier: 1, discount: 'none', expected: undefined },
  { width: -1, height: 900, fabricMultiplier: 1, discount: 'none', expected: undefined },
  { width: 1200, height: -1, fabricMultiplier: 1, discount: 'none', expected: undefined }
]

describe('getKineticsRollerDimensionCost', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics Blockout Roller Blind')

  it.each(dimensionInput)(
    "Given the dimensions ($width x $height) with multiplier '$fabricMultiplier' discounted at $discount should return '$expected' ",
    ({ width, height, fabricMultiplier, discount, expected }) => {
      const factoryDiscount = getFactoryDiscountPercentage(discount)

      if (typeof expected === 'undefined') {
        expect(() =>
          getKineticsRollerDimensionCost(width, height, fabricMultiplier, discount, pricingSchedule)
        ).toThrow()
      } else {
        const result = getKineticsRollerDimensionCost(
          width,
          height,
          fabricMultiplier,
          discount,
          pricingSchedule
        )
        expect(result.cost).toBeCloseTo(expected * WHOLESALE_RATE_MAIN)
        expect(result.netPrice).toBeCloseTo(expected * WHOLESALE_RATE_MAIN * factoryDiscount)
      }
    }
  )
})
