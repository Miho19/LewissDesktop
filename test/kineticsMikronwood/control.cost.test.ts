import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import { getKineticsMikronwoodControlCost } from '@/utility/process/tableEntry/kineticsMikronwood'
import {
  getFactoryDiscountPercentage,
  WHOLESALE_RATE_MAIN,
  WHOLESALE_RATE_MOTOR
} from '@/utility/process/tableEntry'
import { FactoryDiscount } from '@shared/types/process/Discount.types'

const controlInput: {
  control: string
  discount: FactoryDiscount
  expected: number | undefined
}[] = [
  { control: '', discount: 'none', expected: undefined },
  { control: ' ', discount: 'none', expected: 0 },
  { control: 'Cord', discount: 'none', expected: 0 },
  { control: 'cord', discount: 'none', expected: 0 },
  { control: 'lithium-ion', discount: 'none', expected: 257 },
  { control: 'Lithium-ion', discount: 'none', expected: 257 }
]

describe('getKineticsMikronwoodDimensionCost', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics Mikronwood 50mm Venetian')

  it.each(controlInput)(
    'Given the control $control at discount $discount should return $expected',
    ({ control, discount, expected }) => {
      const factoryDiscount = getFactoryDiscountPercentage(discount)

      if (typeof expected === 'undefined') {
        expect(() => getKineticsMikronwoodControlCost(control, discount, pricingSchedule)).toThrow()
        return
      }

      const result = getKineticsMikronwoodControlCost(control, discount, pricingSchedule)

      if (control.toLocaleLowerCase().includes('cord')) {
        expect(result?.cost).toBeCloseTo(expected * WHOLESALE_RATE_MAIN)
        expect(result.netPrice).toBeCloseTo(expected * WHOLESALE_RATE_MAIN * factoryDiscount)

        return
      }

      expect(result?.cost).toBeCloseTo(expected * WHOLESALE_RATE_MOTOR)
    }
  )
})
