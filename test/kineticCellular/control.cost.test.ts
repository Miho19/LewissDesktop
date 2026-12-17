import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import { getKineticsCellularControlCost } from '@renderer/utility/process/tableEntry/kineticsCellular'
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
  { control: 'a', discount: 'none', expected: undefined },
  { control: '', discount: 'none', expected: undefined },
  { control: ' ', discount: 'none', expected: undefined },
  { control: 'cord', discount: 'none', expected: 0 },
  { control: 'lithium-ion', discount: 'none', expected: 154 }
]

describe('Control Pricing', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics 10mm Cellular Blind')

  it.each(controlInput)(
    'given the control $control at discount $discount expect $expected',
    ({ control, discount, expected }) => {
      const factoryDiscount = getFactoryDiscountPercentage(discount)

      if (typeof expected === 'undefined') {
        expect(() => getKineticsCellularControlCost(control, discount, pricingSchedule)).toThrow()
        return
      }

      const result = getKineticsCellularControlCost(control, discount, pricingSchedule)

      if (control.toLocaleLowerCase().includes('cord')) {
        expect(result?.cost).toBeCloseTo(expected * WHOLESALE_RATE_MAIN)
        expect(result.netPrice).toBeCloseTo(expected * WHOLESALE_RATE_MAIN * factoryDiscount)
        return
      }

      expect(result?.cost).toBeCloseTo(expected * WHOLESALE_RATE_MOTOR)
    }
  )
})
