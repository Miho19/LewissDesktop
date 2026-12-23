import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'

import { FactoryDiscount } from '@shared/types/process/Discount.types'
import {
  WHOLESALE_RATE_MAIN,
  WHOLESALE_RATE_MOTOR,
  FREE_MOTORISATION_NET_PRICE
} from '@/utility/process/tableEntry/factoryDiscount'
import { getKineticsRollerControlCost } from '@/utility/process/tableEntry/kineticsRoller/getKineticsRollerControlCost'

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

const netPriceInput: {
  control: string
  length: string
  discount: FactoryDiscount
  expected: number | undefined
}[] = [
  {
    control: 'Lithium-ion Internal / white',
    length: '  ',
    expected: 170 * WHOLESALE_RATE_MOTOR,
    discount: 'none'
  },

  {
    control: 'Lithium-ion Internal / white',
    length: '  ',
    expected: 170 * WHOLESALE_RATE_MOTOR,
    discount: '15%'
  },

  {
    control: 'Lithium-ion Internal / white',
    length: '  ',
    expected: FREE_MOTORISATION_NET_PRICE,
    discount: 'free motorisation'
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
    discount: '15%'
  },

  {
    control: 'Lithium-ion External / white',
    length: '  ',
    expected: FREE_MOTORISATION_NET_PRICE + 105.0 * WHOLESALE_RATE_MOTOR,
    discount: 'free motorisation'
  }
]

describe('getKineticsRollerControlCost', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics Blockout Roller Blind')

  it.each(controlInput)(
    'given the control: $control with length: $length at discount $discount should return cost of $expected',
    ({ control, length, discount, expected }) => {
      const controlString = `${control} / ${length}`

      if (typeof expected === 'undefined') {
        expect(() =>
          getKineticsRollerControlCost(controlString, discount, pricingSchedule)
        ).toThrow()
        return
      }

      const result = getKineticsRollerControlCost(controlString, discount, pricingSchedule)
      expect(result.cost).toBeCloseTo(expected)
    }
  )

  it.each(netPriceInput)(
    'given the control: $control with length: $length at discount $discount should return netPrice of $expected',
    ({ control, length, discount, expected }) => {
      const controlString = `${control} / ${length}`

      if (typeof expected === 'undefined') {
        expect(() =>
          getKineticsRollerControlCost(controlString, discount, pricingSchedule)
        ).toThrow()
        return
      }

      const result = getKineticsRollerControlCost(controlString, discount, pricingSchedule)
      expect(result.netPrice).toBeCloseTo(expected)
    }
  )
})
