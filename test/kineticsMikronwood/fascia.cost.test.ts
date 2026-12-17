import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import { getKineticsMikronwoodFasciaCost } from '@/utility/process/tableEntry/kineticsMikronwood'
import { getFactoryDiscountPercentage, WHOLESALE_RATE_MAIN } from '@/utility/process/tableEntry'
import { FactoryDiscount } from '@shared/types/process/Discount.types'

const fasciaInput: {
  fascia: string
  discount: FactoryDiscount
  expected: number | undefined
}[] = [
  { fascia: '', discount: 'none', expected: undefined },
  { fascia: ' ', discount: 'none', expected: undefined },
  { fascia: 'none', discount: 'none', expected: 0 },
  { fascia: ' none', discount: 'none', expected: 0 },
  { fascia: 'none ', discount: 'none', expected: 0 },
  { fascia: ' none ', discount: 'none', expected: 0 },
  { fascia: 'sadad', discount: 'none', expected: undefined },
  { fascia: 'Flat', discount: 'none', expected: 19 },
  { fascia: 'flat', discount: 'none', expected: 19 },
  { fascia: 'Colonial', discount: 'none', expected: 19 },
  { fascia: 'colonial', discount: 'none', expected: 19 }
]

describe('getKineticsMikronwoodFasciaCost', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics Mikronwood 50mm Venetian')

  it.each(fasciaInput)(
    'Given the fascia $fascia at discount $discount should return $expected',
    ({ fascia, discount, expected }) => {
      const factoryDiscount = getFactoryDiscountPercentage(discount)

      if (typeof expected === 'undefined') {
        expect(() => getKineticsMikronwoodFasciaCost(fascia, discount, pricingSchedule)).toThrow()
      } else {
        const result = getKineticsMikronwoodFasciaCost(fascia, discount, pricingSchedule)
        expect(result?.cost).toBeCloseTo(expected * WHOLESALE_RATE_MAIN)
        expect(result.netPrice).toBeCloseTo(expected * WHOLESALE_RATE_MAIN * factoryDiscount)
      }
    }
  )
})
