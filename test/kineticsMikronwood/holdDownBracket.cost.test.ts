import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import { getKineticsMikronwoodHoldDownBracketCost } from '@/utility/process/tableEntry/kineticsMikronwood'
import { getFactoryDiscountPercentage, WHOLESALE_RATE_MAIN } from '@/utility/process/tableEntry'
import { FactoryDiscount } from '@shared/types/process/Discount.types'

const fasciaInput: {
  holdDownBracket: string
  discount: FactoryDiscount
  expected: number | undefined
}[] = [
  { holdDownBracket: '', discount: 'none', expected: undefined },
  { holdDownBracket: ' ', discount: 'none', expected: undefined },
  { holdDownBracket: 'none', discount: 'none', expected: 0 },
  { holdDownBracket: 'none ', discount: 'none', expected: 0 },
  { holdDownBracket: ' none ', discount: 'none', expected: 0 },
  { holdDownBracket: ' none', discount: 'none', expected: 0 },
  { holdDownBracket: 'None', discount: 'none', expected: 0 },
  { holdDownBracket: 'sadad', discount: 'none', expected: undefined },
  { holdDownBracket: 'Antique Brass', discount: 'none', expected: 12 },
  { holdDownBracket: 'antique brass', discount: 'none', expected: 12 }
]

describe('getKineticsMikronwoodHoldDownBracketCost', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics Mikronwood 50mm Venetian')

  it.each(fasciaInput)(
    'Given the hold down bracket $holdDownBracket at discount $discount should return $expected',
    ({ holdDownBracket, discount, expected }) => {
      const factoryDiscount = getFactoryDiscountPercentage(discount)

      if (typeof expected === 'undefined') {
        expect(() =>
          getKineticsMikronwoodHoldDownBracketCost(holdDownBracket, discount, pricingSchedule)
        ).toThrow()
      } else {
        const result = getKineticsMikronwoodHoldDownBracketCost(
          holdDownBracket,
          discount,
          pricingSchedule
        )
        expect(result?.cost).toBeCloseTo(expected * WHOLESALE_RATE_MAIN)
        expect(result.netPrice).toBeCloseTo(expected * WHOLESALE_RATE_MAIN * factoryDiscount)
      }
    }
  )
})
