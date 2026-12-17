import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import { getKineticsRollerControlCost } from '@renderer/utility/process/tableEntry/kineticsRoller'
import {
  getFactoryDiscountPercentage,
  WHOLESALE_RATE_MAIN,
  WHOLESALE_RATE_MOTOR
} from '@/utility/process/tableEntry'

// add in test cases for surcharge colours
const controlInput: {
  control: string
  length: string
  expected: number | undefined
}[] = [
  {
    control: 'Chain FastRise / White',
    length: '1000',
    expected: 21
  },
  {
    control: 'Chain FastRise / White',
    length: '2000',
    expected: 21
  },
  {
    control: 'Chain FastRise / White',
    length: '10000000',
    expected: undefined
  },

  {
    control: 'Chain FastRise / Black',
    length: '   ',
    expected: undefined
  },

  {
    control: 'Chain FastRise / Black',
    length: '',
    expected: undefined
  },
  {
    control: 'Chain FastRise / White',
    length: '0',
    expected: undefined
  },

  {
    control: 'Chain FastRise / White',
    length: '-1',
    expected: undefined
  },

  {
    control: '',
    length: '1000',
    expected: undefined
  },

  {
    control: '  ',
    length: '1000',
    expected: undefined
  },

  {
    control: 'Chain FastRise',
    length: 'a',
    expected: undefined
  },

  {
    control: 'Lithium-ion / white',
    length: '1000',
    expected: 170
  },
  {
    control: 'Lithium-ion / white',
    length: '',
    expected: 170
  },

  {
    control: 'Lithium-ion / white',
    length: '  ',
    expected: 170
  },

  {
    control: 'Hardwired Smart Home / white',
    length: '1000',
    expected: 202
  },

  {
    control: 'Hardwired WiFi Remote Control / white',
    length: '1000',
    expected: 202
  }
]

describe('getKineticsRollerControlCost', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics Blockout Roller Blind')

  it.each(controlInput)(
    'given the control: $control with length: $length should return $expected',
    ({ control, length, expected }) => {
      const discount = 'none'
      const factoryDiscount = getFactoryDiscountPercentage(discount)
      const controlString = `${control} / ${length}`
      const result = getKineticsRollerControlCost(controlString, 'none', pricingSchedule)

      if (typeof expected === 'undefined') {
        expect(result).toBeUndefined()
        return
      }

      if (control.toLocaleLowerCase().includes('chain')) {
        expect(result?.cost).toBeCloseTo(expected * WHOLESALE_RATE_MAIN)
        expect(result?.netPrice).toBeCloseTo(expected * WHOLESALE_RATE_MAIN * factoryDiscount)

        return
      }

      expect(result?.cost).toBeCloseTo(expected * WHOLESALE_RATE_MOTOR)
    }
  )
})
