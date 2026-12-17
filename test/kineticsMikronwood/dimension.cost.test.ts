// getKineticsMikronwoodDimensionCost

import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import { getKineticsMikronwoodDimensionCost } from '@/utility/process/tableEntry/kineticsMikronwood'
import { getFactoryDiscountPercentage, WHOLESALE_RATE_MAIN } from '@/utility/process/tableEntry'
import { FactoryDiscount } from '@shared/types/process/Discount.types'

const dimensionInput: {
  width: number
  height: number
  discount: FactoryDiscount
  expected: number | undefined
}[] = [
  { width: 1200, height: 900, discount: 'none', expected: 528 },
  { width: 1199, height: 900, discount: 'none', expected: 528 },
  { width: 1101, height: 900, discount: 'none', expected: 528 },
  { width: 1200, height: 899, discount: 'none', expected: 528 },
  { width: 1200, height: 801, discount: 'none', expected: 528 },
  { width: 0, height: 900, discount: 'none', expected: undefined },
  { width: -1, height: 900, discount: 'none', expected: undefined },
  { width: 1200, height: 0, discount: 'none', expected: undefined },
  { width: 1200, height: -1, discount: 'none', expected: undefined }
]

describe('getKineticsMikronwoodDimensionCost', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics Mikronwood 50mm Venetian')

  it.each(dimensionInput)(
    'Given the dimensions ($width x $height) at discount $discount should return $expected',
    ({ width, height, discount, expected }) => {
      const factoryDiscount = getFactoryDiscountPercentage(discount)

      if (typeof expected === 'undefined') {
        expect(() =>
          getKineticsMikronwoodDimensionCost(width, height, discount, pricingSchedule)
        ).toThrow()
      } else {
        const result = getKineticsMikronwoodDimensionCost(width, height, discount, pricingSchedule)
        expect(result?.cost).toBeCloseTo(expected * WHOLESALE_RATE_MAIN)
        expect(result.netPrice).toBeCloseTo(expected * WHOLESALE_RATE_MAIN * factoryDiscount)
      }
    }
  )
})
