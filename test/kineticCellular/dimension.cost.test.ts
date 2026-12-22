import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import {
  getFactoryDiscountPercentage,
  WHOLESALE_RATE_MAIN
} from '@/utility/process/tableEntry/getProjectFileTableEntryList'
import { FactoryDiscount } from '@shared/types/process/Discount.types'
import { getKineticsCellularDimensionCost } from '@/utility/process/tableEntry/kineticsCellular/getKineticsCellularDimensionCost'

const dimensionInput: {
  width: number
  height: number
  fabricName: string
  discount: FactoryDiscount
  expected: number | undefined
}[] = [
  { width: 1200, height: 900, fabricName: 'Translucent', discount: 'none', expected: 387.11 },
  { width: 1986, height: 988, fabricName: 'Translucent', discount: 'none', expected: 613.03 },
  { width: -1000, height: 988, fabricName: 'Translucent', discount: 'none', expected: undefined },
  { width: 1200, height: 988, fabricName: 'Translunt', discount: 'none', expected: undefined },
  { width: 1000, height: -988, fabricName: 'Translucent', discount: 'none', expected: undefined },
  { width: 240, height: 900, fabricName: 'Translucent', discount: 'none', expected: 196.86 },
  { width: 300, height: 3600, fabricName: 'Translucent', discount: 'none', expected: 422.78 },
  { width: 3499, height: 1999, fabricName: 'Translucent', discount: 'none', expected: 1769.08 },
  { width: 0, height: 0, fabricName: 'Blockout', discount: 'none', expected: undefined },
  { width: -1, height: 0, fabricName: 'Blockout', discount: 'none', expected: undefined },
  { width: 0, height: -1, fabricName: 'Blockout', discount: 'none', expected: undefined },
  { width: -1, height: -1, fabricName: 'Blockout', discount: 'none', expected: undefined },
  { width: 1200, height: 900, fabricName: 'Blockout', discount: 'none', expected: 445.18 },
  { width: 0, height: 0, fabricName: 'Translucent', discount: 'none', expected: undefined },
  { width: 0, height: 0, fabricName: '432', discount: 'none', expected: undefined },
  { width: 1200, height: 900, fabricName: '', discount: 'none', expected: undefined },
  { width: 1200, height: 900, fabricName: '    ', discount: 'none', expected: undefined },
  { width: 240, height: 240, fabricName: 'Translucent', discount: 'none', expected: 161.19 },

  {
    width: 1200,
    height: 900,
    fabricName: 'Translucent',
    discount: '15%',
    expected: 387.11
  },
  {
    width: 1986,
    height: 988,
    fabricName: 'Translucent',
    discount: '15%',
    expected: 613.03
  },
  {
    width: 240,
    height: 900,
    fabricName: 'Translucent',
    discount: '15%',
    expected: 196.86
  },
  {
    width: 300,
    height: 3600,
    fabricName: 'Translucent',
    discount: '15%',
    expected: 422.78
  },
  {
    width: 3499,
    height: 1999,
    fabricName: 'Translucent',
    discount: '15%',
    expected: 1769.08
  },
  {
    width: 1200,
    height: 900,
    fabricName: 'Blockout',
    discount: '15%',
    expected: 445.18
  },
  {
    width: 240,
    height: 240,
    fabricName: 'Translucent',
    discount: '15%',
    expected: 161.19
  }
]

describe('getKineticsCellularDimensionCost', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics 10mm Cellular Blind')

  it.each(dimensionInput)(
    'given the dimension $widthx$height with opacity $fabricName discounted at $discount expect $expected',
    ({ width, height, fabricName, discount, expected }) => {
      const factoryDiscount = getFactoryDiscountPercentage(discount)

      if (typeof expected === 'undefined') {
        expect(() =>
          getKineticsCellularDimensionCost(width, height, fabricName, discount, pricingSchedule)
        ).toThrow()
      } else {
        const result = getKineticsCellularDimensionCost(
          width,
          height,
          fabricName,
          discount,
          pricingSchedule
        )
        expect(result.cost).toBeCloseTo(expected * WHOLESALE_RATE_MAIN)
        expect(result.netPrice).toBeCloseTo(expected * WHOLESALE_RATE_MAIN * factoryDiscount)
      }
    }
  )
})
