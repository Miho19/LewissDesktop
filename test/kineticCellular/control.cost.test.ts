import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import {
  FREE_MOTORISATION_NET_PRICE,
  WHOLESALE_RATE_MOTOR
} from '@/utility/process/tableEntry/getProjectFileTableEntryList'
import { FactoryDiscount } from '@shared/types/process/Discount.types'
import { getKineticsCellularControlCost } from '@/utility/process/tableEntry/kineticsCellular/getKineticsCellularControlCost'

const controlInput: {
  control: string
  length: string
  discount: FactoryDiscount
  expected: number | undefined
}[] = [
  {
    control: 'a / white',
    discount: 'none',
    expected: undefined,
    length: '1000'
  },
  {
    control: '/ white',
    discount: 'none',
    expected: undefined,
    length: '1000'
  },
  {
    control: ' / white',
    discount: 'none',
    expected: undefined,
    length: '1000'
  },
  {
    control: 'cord / white',
    discount: 'none',
    expected: 0,
    length: '1000'
  },
  {
    control: 'lithium-ion / white',
    discount: 'none',
    expected: 259 * WHOLESALE_RATE_MOTOR,
    length: '1000'
  }
]

const netPriceInput: {
  control: string
  length: string
  discount: FactoryDiscount
  expected: number | undefined
}[] = [
  {
    control: 'a / white',
    discount: 'none',
    expected: undefined,
    length: '1000'
  },
  {
    control: '/ white',
    discount: 'none',
    expected: undefined,
    length: '1000'
  },
  {
    control: ' / white',
    discount: 'none',
    expected: undefined,
    length: '1000'
  },
  {
    control: 'cord / white',
    discount: 'none',
    expected: 0,
    length: '1000'
  },
  {
    control: 'lithium-ion / white',
    discount: 'free motorisation',
    expected: FREE_MOTORISATION_NET_PRICE + 105.0 * WHOLESALE_RATE_MOTOR,
    length: '1000'
  },

  {
    control: 'lithium-ion / white',
    discount: 'none',
    expected: 259 * WHOLESALE_RATE_MOTOR,
    length: '1000'
  },

  {
    control: 'lithium-ion / white',
    discount: '15%',
    expected: 259 * WHOLESALE_RATE_MOTOR,
    length: '1000'
  }
]

describe('Control Pricing', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics 10mm Cellular Blind')

  it.each(controlInput)(
    'given the control $control with length $length at discount $discount should return cost of $expected',
    ({ control, length, discount, expected }) => {
      const controlString = `${control} / ${length}`

      if (typeof expected === 'undefined') {
        expect(() =>
          getKineticsCellularControlCost(controlString, discount, pricingSchedule)
        ).toThrow()
        return
      }

      const result = getKineticsCellularControlCost(controlString, discount, pricingSchedule)
      expect(result.cost).toBeCloseTo(expected)
    }
  )

  it.each(netPriceInput)(
    'given the control $control with length $length at discount $discount should return netPrice of $expected',
    ({ control, length, discount, expected }) => {
      const controlString = `${control} / ${length}`

      if (typeof expected === 'undefined') {
        expect(() =>
          getKineticsCellularControlCost(controlString, discount, pricingSchedule)
        ).toThrow()
        return
      }

      const result = getKineticsCellularControlCost(controlString, discount, pricingSchedule)
      expect(result.netPrice).toBeCloseTo(expected)
    }
  )
})
