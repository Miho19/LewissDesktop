import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import { WHOLESALE_RATE_MAIN } from '@/utility/process/tableEntry/getProjectFileTableEntryList'
import { FactoryDiscount } from '@shared/types/process/Discount.types'
import { getKineticsMikronwoodFasciaCost } from '@/utility/process/tableEntry/kineticsMikronwood/getKineticsMikronwoodFasciaCost'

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
  { fascia: 'Flat', discount: 'none', expected: 19 * WHOLESALE_RATE_MAIN },
  { fascia: 'flat', discount: 'none', expected: 19 * WHOLESALE_RATE_MAIN },
  { fascia: 'Colonial', discount: 'none', expected: 19 * WHOLESALE_RATE_MAIN },
  { fascia: 'colonial', discount: 'none', expected: 19 * WHOLESALE_RATE_MAIN }
]

describe('getKineticsMikronwoodFasciaCost', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics Mikronwood 50mm Venetian')

  it.each(fasciaInput)(
    'Given the fascia $fascia at discount $discount should return $expected',
    ({ fascia, discount, expected }) => {
      if (typeof expected === 'undefined') {
        expect(() => getKineticsMikronwoodFasciaCost(fascia, discount, pricingSchedule)).toThrow()
      } else {
        const result = getKineticsMikronwoodFasciaCost(fascia, discount, pricingSchedule)
        expect(result.cost).toBeCloseTo(expected)
      }
    }
  )
})
