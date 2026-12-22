import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import { WHOLESALE_RATE_MAIN } from '@/utility/process/tableEntry/getProjectFileTableEntryList'
import { FactoryDiscount } from '@shared/types/process/Discount.types'
import { getKineticsMikronwoodHoldDownBracketCost } from '@/utility/process/tableEntry/kineticsMikronwood/getKineticsMikronwoodHoldDownBracketCost'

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
  { holdDownBracket: 'Antique Brass', discount: 'none', expected: 12 * WHOLESALE_RATE_MAIN },
  { holdDownBracket: 'antique brass', discount: 'none', expected: 12 * WHOLESALE_RATE_MAIN }
]

describe('getKineticsMikronwoodHoldDownBracketCost', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics Mikronwood 50mm Venetian')

  it.each(fasciaInput)(
    'Given the hold down bracket $holdDownBracket at discount $discount should return $expected',
    ({ holdDownBracket, discount, expected }) => {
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
        expect(result?.cost).toBeCloseTo(expected)
      }
    }
  )
})
