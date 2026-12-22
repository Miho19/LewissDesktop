import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import {
  getFactoryDiscountPercentage,
  WHOLESALE_RATE_MAIN
} from '@/utility/process/tableEntry/getProjectFileTableEntryList'
import { FactoryDiscount } from '@shared/types/process/Discount.types'
import { getKineticsCellularHeadrailCost } from '@/utility/process/tableEntry/kineticsCellular/getKineticsCellularHeadrailCost'

const headrailInput: {
  headrailColour: string
  discount: FactoryDiscount
  expected: number | undefined
}[] = [
  { headrailColour: '', discount: 'none', expected: undefined },
  { headrailColour: 'black', discount: 'none', expected: 0 },
  { headrailColour: 'white', discount: 'none', expected: 0 },
  { headrailColour: 'off white', discount: 'none', expected: 0 },
  { headrailColour: ' ', discount: 'none', expected: undefined },
  { headrailColour: 'custom', discount: 'none', expected: 103 }
]

describe('getKineticsCellularHeadrailCost', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics 10mm Cellular Blind')

  it.each(headrailInput)(
    'Given $headrailColour at discount $discount expect $expected',
    ({ headrailColour, discount, expected }) => {
      const factoryDiscount = getFactoryDiscountPercentage(discount)

      if (typeof expected === 'undefined') {
        expect(() =>
          getKineticsCellularHeadrailCost(headrailColour, discount, pricingSchedule)
        ).toThrow()
      } else {
        const result = getKineticsCellularHeadrailCost(headrailColour, discount, pricingSchedule)
        expect(result?.cost).toBeCloseTo(expected * WHOLESALE_RATE_MAIN)
        expect(result.netPrice).toBeCloseTo(expected * WHOLESALE_RATE_MAIN * factoryDiscount)
      }
    }
  )
})
