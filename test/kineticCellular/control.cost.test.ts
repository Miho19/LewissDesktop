import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import { getKineticsCellularControlCost } from '@renderer/utility/process/tableEntry/kineticsCellular'
import {
  FREE_MOTORISATION_NET_PRICE,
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
  { control: 'lithium-ion', discount: 'none', expected: 259 * WHOLESALE_RATE_MOTOR }
]

const netPriceInput: {
  control: string
  discount: FactoryDiscount
  expected: number | undefined
}[] = [
  { control: 'a', discount: 'none', expected: undefined },
  { control: '', discount: 'none', expected: undefined },
  { control: ' ', discount: 'none', expected: undefined },
  { control: 'cord', discount: 'none', expected: 0 },
  {
    control: 'lithium-ion',
    discount: 'free motorisation',
    expected: FREE_MOTORISATION_NET_PRICE + 105.0 * WHOLESALE_RATE_MOTOR
  },

  {
    control: 'lithium-ion',
    discount: 'none',
    expected: 259 * WHOLESALE_RATE_MOTOR
  },

  {
    control: 'lithium-ion',
    discount: '15%',
    expected: 259 * WHOLESALE_RATE_MOTOR
  }
]

describe('Control Pricing', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics 10mm Cellular Blind')

  it.each(controlInput)(
    'given the control $control at discount $discount should return cost of $expected',
    ({ control, discount, expected }) => {
      if (typeof expected === 'undefined') {
        expect(() => getKineticsCellularControlCost(control, discount, pricingSchedule)).toThrow()
        return
      }

      const result = getKineticsCellularControlCost(control, discount, pricingSchedule)
      expect(result.cost).toBeCloseTo(expected)
    }
  )

  it.each(netPriceInput)(
    'given the control $control at discount $discount should return netPrice of $expected',
    ({ control, discount, expected }) => {
      if (typeof expected === 'undefined') {
        expect(() => getKineticsCellularControlCost(control, discount, pricingSchedule)).toThrow()
        return
      }

      const result = getKineticsCellularControlCost(control, discount, pricingSchedule)
      expect(result.netPrice).toBeCloseTo(expected)
    }
  )
})
