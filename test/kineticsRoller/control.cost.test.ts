import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import { getKineticsRollerControlCost } from '@renderer/utility/process/tableEntry/kineticsRoller'
import {
  FREE_MOTORISATION_NET_PRICE,
  getFactoryDiscountPercentage,
  WHOLESALE_RATE_MAIN,
  WHOLESALE_RATE_MOTOR
} from '@/utility/process/tableEntry'
import { FactoryDiscount } from '@shared/types/process/Discount.types'

// need to add net price test

const controlInput: {
  control: string
  length: string
  discount: FactoryDiscount
  expected: number | undefined
}[] = [
  {
    control: 'Chain FastRise / White',
    length: '1000',
    expected: 21 * WHOLESALE_RATE_MAIN,
    discount: 'none'
  },
  {
    control: 'Chain FastRise / White',
    length: '2000',
    expected: 21 * WHOLESALE_RATE_MAIN,
    discount: 'none'
  },
  {
    control: 'Chain FastRise / White',
    length: '10000000',
    expected: undefined,
    discount: 'none'
  },

  {
    control: 'Chain FastRise / Black',
    length: '   ',
    expected: undefined,
    discount: 'none'
  },

  {
    control: 'Chain FastRise / Black',
    length: '',
    expected: undefined,
    discount: 'none'
  },
  {
    control: 'Chain FastRise / White',
    length: '0',
    expected: undefined,
    discount: 'none'
  },

  {
    control: 'Chain FastRise / White',
    length: '-1',
    expected: undefined,
    discount: 'none'
  },

  {
    control: '',
    length: '1000',
    expected: undefined,
    discount: 'none'
  },

  {
    control: '  ',
    length: '1000',
    expected: undefined,
    discount: 'none'
  },

  {
    control: 'Chain FastRise',
    length: 'a',
    expected: undefined,
    discount: 'none'
  },

  {
    control: 'Lithium-ion Internal / white',
    length: '1000',
    expected: 170 * WHOLESALE_RATE_MOTOR,
    discount: 'none'
  },
  {
    control: 'Lithium-ion Internal / white',
    length: '',
    expected: 170 * WHOLESALE_RATE_MOTOR,
    discount: 'none'
  },

  {
    control: 'Lithium-ion Internal / white',
    length: '  ',
    expected: 170 * WHOLESALE_RATE_MOTOR,
    discount: 'none'
  },

  //

  {
    control: 'Lithium-ion External / white',
    length: '1000',
    expected: 259 * WHOLESALE_RATE_MOTOR,
    discount: 'none'
  },
  {
    control: 'Lithium-ion External / white',
    length: '',
    expected: 259 * WHOLESALE_RATE_MOTOR,
    discount: 'none'
  },

  {
    control: 'Lithium-ion External / white',
    length: '  ',
    expected: 259 * WHOLESALE_RATE_MOTOR,
    discount: 'none'
  },

  {
    control: 'Lithium-ion External / white',
    length: '  ',
    expected: 259 * WHOLESALE_RATE_MOTOR,
    discount: 'free motorisation'
  },

  {
    control: 'Lithium-ion Internal / white',
    length: '  ',
    expected: 170 * WHOLESALE_RATE_MOTOR,
    discount: 'free motorisation'
  },

  {
    control: 'Hardwired Smart Home / white',
    length: '1000',
    expected: 202 * WHOLESALE_RATE_MOTOR,
    discount: 'none'
  },

  {
    control: 'Hardwired WiFi Remote Control / white',
    length: '1000',
    expected: 202 * WHOLESALE_RATE_MOTOR,
    discount: 'none'
  }
]

describe('getKineticsRollerControlCost', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics Blockout Roller Blind')

  it.each(controlInput)(
    'given the control: $control with length: $length at discount $discount should return $expected',
    ({ control, length, discount, expected }) => {
      const controlString = `${control} / ${length}`

      if (typeof expected === 'undefined') {
        expect(() =>
          getKineticsRollerControlCost(controlString, discount, pricingSchedule)
        ).toThrow()
        return
      }

      const result = getKineticsRollerControlCost(controlString, discount, pricingSchedule)

      if (control.toLocaleLowerCase().includes('chain')) {
        expect(result.cost).toBeCloseTo(expected)
        expect(result.netPrice).toBeCloseTo(expected)

        return
      }

      expect(result.cost).toBeCloseTo(expected)
    }
  )
})
