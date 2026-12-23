import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import { FactoryDiscount } from '@shared/types/process/Discount.types'
import { WHOLESALE_RATE_MAIN } from '@/utility/process/tableEntry/factoryDiscount'
import { getKineticsRollerDimensionCost } from '@/utility/process/tableEntry/kineticsRoller/getKineticsRollerDimensionCost'

const dimensionInput: {
  width: number
  height: number
  fabricMultiplier: number
  discount: FactoryDiscount
  expected: number | undefined
}[] = [
  {
    width: 1200,
    height: 900,
    fabricMultiplier: 1,
    discount: 'none',
    expected: 333.03 * WHOLESALE_RATE_MAIN
  },
  {
    width: 1199,
    height: 900,
    fabricMultiplier: 1,
    discount: 'none',
    expected: 333.03 * WHOLESALE_RATE_MAIN
  },
  {
    width: 1101,
    height: 900,
    fabricMultiplier: 1,
    discount: 'none',
    expected: 333.03 * WHOLESALE_RATE_MAIN
  },
  {
    width: 1200,
    height: 899,
    fabricMultiplier: 1,
    discount: 'none',
    expected: 333.03 * WHOLESALE_RATE_MAIN
  },
  {
    width: 1200,
    height: 801,
    fabricMultiplier: 1,
    discount: 'none',
    expected: 333.03 * WHOLESALE_RATE_MAIN
  },
  {
    width: 1101,
    height: 801,
    fabricMultiplier: 1,
    discount: 'none',
    expected: 333.03 * WHOLESALE_RATE_MAIN
  },
  { width: 0, height: 900, fabricMultiplier: 1, discount: 'none', expected: undefined },
  { width: -1, height: 900, fabricMultiplier: 1, discount: 'none', expected: undefined },
  { width: 1200, height: -1, fabricMultiplier: 1, discount: 'none', expected: undefined }
]

describe('getKineticsRollerDimensionCost', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics Blockout Roller Blind')

  it.each(dimensionInput)(
    "Given the dimensions ($width x $height) with multiplier '$fabricMultiplier' discounted at $discount should return '$expected' ",
    ({ width, height, fabricMultiplier, discount, expected }) => {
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
        expect(result.cost).toBeCloseTo(expected)
      }
    }
  )
})
