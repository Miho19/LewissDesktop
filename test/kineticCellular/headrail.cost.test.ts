import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import { getKineticsCellularHeadrailCost } from '@renderer/utility/process/tableEntry/kineticsCellular'
import { WHOLESALE_RATE_MAIN } from '@/utility/process/tableEntry'
import { ProcessSheetFactoryDiscount } from '@shared/types/process/SubmitSheet.types'

const headrailInput: {
  headrailColour: string
  discount: ProcessSheetFactoryDiscount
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
      if (typeof expected === 'undefined') {
        expect(() =>
          getKineticsCellularHeadrailCost(headrailColour, discount, pricingSchedule)
        ).toThrow()
      } else {
        const result = getKineticsCellularHeadrailCost(headrailColour, discount, pricingSchedule)
        expect(result?.cost).toBeCloseTo(expected * WHOLESALE_RATE_MAIN)
      }
    }
  )
})
