import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import { getKineticsRollerControlCost } from '@renderer/utility/process/tableEntry/kineticsRoller'
import {
  getFactoryDiscountPercentage,
  WHOLESALE_RATE_MAIN,
  WHOLESALE_RATE_MOTOR
} from '@/utility/process/tableEntry'
import { FactoryDiscount } from '@shared/types/process/Discount.types'

// Lithium-ion Internal
// (103171 or 103200)

// Chain FastRise - White - 750mm

// add in test cases for surcharge colours
const controlInput: {
  control: string
  length: string
  discount: FactoryDiscount
  expected: number | undefined
}[] = [
  {
    control: 'Chain FastRise / White',
    length: '1000',
    expected: 21,
    discount: 'none'
  },
  {
    control: 'Chain FastRise / White',
    length: '2000',
    expected: 21,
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
    expected: 170,
    discount: 'none'
  },
  {
    control: 'Lithium-ion Internal / white',
    length: '',
    expected: 170,
    discount: 'none'
  },

  {
    control: 'Lithium-ion Internal / white',
    length: '  ',
    expected: 170,
    discount: 'none'
  },

  //

  {
    control: 'Lithium-ion External / white',
    length: '1000',
    expected: 259,
    discount: 'none'
  },
  {
    control: 'Lithium-ion External / white',
    length: '',
    expected: 259,
    discount: 'none'
  },

  {
    control: 'Lithium-ion External / white',
    length: '  ',
    expected: 259,
    discount: 'none'
  },

  {
    control: 'Hardwired Smart Home / white',
    length: '1000',
    expected: 202,
    discount: 'none'
  },

  {
    control: 'Hardwired WiFi Remote Control / white',
    length: '1000',
    expected: 202,
    discount: 'none'
  }
]

describe('getKineticsRollerControlCost', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics Blockout Roller Blind')

  it.each(controlInput)(
    'given the control: $control with length: $length at discount $discount should return $expected',
    ({ control, length, discount, expected }) => {
      const factoryDiscount = getFactoryDiscountPercentage(discount)
      const controlString = `${control} / ${length}`

      if (typeof expected === 'undefined') {
        expect(() => getKineticsRollerControlCost(controlString, 'none', pricingSchedule)).toThrow()
        return
      }

      const result = getKineticsRollerControlCost(controlString, 'none', pricingSchedule)

      if (control.toLocaleLowerCase().includes('chain')) {
        expect(result?.cost).toBeCloseTo(expected * WHOLESALE_RATE_MAIN)
        expect(result?.netPrice).toBeCloseTo(expected * WHOLESALE_RATE_MAIN * factoryDiscount)

        return
      }

      expect(result?.cost).toBeCloseTo(expected * WHOLESALE_RATE_MOTOR)
    }
  )
})
