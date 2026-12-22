import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import { WHOLESALE_RATE_MOTOR } from '@/utility/process/tableEntry/getProjectFileTableEntryList'
import { FactoryDiscount } from '@shared/types/process/Discount.types'
import { getKineticsMikronwoodControlCost } from '@/utility/process/tableEntry/kineticsMikronwood/getKineticsMikronwoodControlCost'

const controlInput: {
  control: string
  discount: FactoryDiscount
  expected: number | undefined
}[] = [
  { control: '', discount: 'none', expected: undefined },
  { control: ' ', discount: 'none', expected: 0 },
  { control: 'Cord', discount: 'none', expected: 0 },
  { control: 'cord', discount: 'none', expected: 0 },
  { control: 'lithium-ion', discount: 'none', expected: 257 * WHOLESALE_RATE_MOTOR },
  { control: 'Lithium-ion', discount: 'none', expected: 257 * WHOLESALE_RATE_MOTOR }
]

describe('getKineticsMikronwoodDimensionCost', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics Mikronwood 50mm Venetian')

  it.each(controlInput)(
    'Given the control $control at discount $discount should return $expected',
    ({ control, discount, expected }) => {
      if (typeof expected === 'undefined') {
        expect(() => getKineticsMikronwoodControlCost(control, discount, pricingSchedule)).toThrow()
        return
      }

      const result = getKineticsMikronwoodControlCost(control, discount, pricingSchedule)
      expect(result.cost).toBeCloseTo(expected)
    }
  )
})
