import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import { getKineticsRollerBottomRailCost } from '@renderer/utility/process/tableEntry/kineticsRoller'
import {
  getFactoryDiscountPercentage,
  WHOLESALE_RATE_MAIN
} from '@/utility/process/tableEntry/getProjectFileTableEntryList'
import { FactoryDiscount } from '@shared/types/process/Discount.types'

// add in test cases for surcharge custom colours
const bottomRailInput: {
  width: number
  bottomRailType: string
  bottomRailColour: string
  discount: FactoryDiscount
  expected: number | undefined
}[] = [
  {
    width: 1200,
    bottomRailType: 'flat bottom',
    bottomRailColour: 'black',
    expected: 0,
    discount: 'none'
  },
  {
    width: 0,
    bottomRailType: 'flat bottom',
    bottomRailColour: 'black',
    expected: undefined,
    discount: 'none'
  },

  {
    width: -1,
    bottomRailType: 'flat bottom',
    bottomRailColour: 'black',
    expected: undefined,
    discount: 'none'
  },
  {
    width: 1200,
    bottomRailType: '',
    bottomRailColour: 'black',
    expected: undefined,
    discount: 'none'
  },
  {
    width: 1200,
    bottomRailType: 'flat bottom',
    bottomRailColour: '',
    expected: undefined,
    discount: 'none'
  },

  {
    width: 1200,
    bottomRailType: ' ',
    bottomRailColour: 'black',
    expected: undefined,
    discount: 'none'
  },
  {
    width: 1200,
    bottomRailType: 'flat bottom',
    bottomRailColour: ' ',
    expected: undefined,
    discount: 'none'
  },

  {
    width: 1200,
    bottomRailType: '',
    bottomRailColour: 'black',
    expected: undefined,
    discount: 'none'
  },
  {
    width: 1200,
    bottomRailType: 'flat',
    bottomRailColour: 'black',
    expected: undefined,
    discount: 'none'
  },

  {
    width: 1200,
    bottomRailType: '',
    bottomRailColour: 'bla',
    expected: undefined,
    discount: 'none'
  },

  {
    width: 1200,
    bottomRailType: 'deluxe',
    bottomRailColour: 'black',
    expected: 15.6,
    discount: 'none'
  }
]

describe('getKineticsRollerBottomRailCost', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics Blockout Roller Blind')

  it.each(bottomRailInput)(
    'given the width $width with bottom rail $bottomRailType - $bottomRailColour at discount $discount should return $expected',
    ({ width, bottomRailType, bottomRailColour, discount, expected }) => {
      const factoryDiscount = getFactoryDiscountPercentage(discount)
      const bottomRail = `${bottomRailType} - ${bottomRailColour}`

      if (typeof expected === 'undefined') {
        expect(() =>
          getKineticsRollerBottomRailCost(width, bottomRail, 'none', pricingSchedule)
        ).toThrow()
      } else {
        const result = getKineticsRollerBottomRailCost(width, bottomRail, 'none', pricingSchedule)
        expect(result.cost).toBeCloseTo(expected * WHOLESALE_RATE_MAIN)
        expect(result.netPrice).toBeCloseTo(expected * WHOLESALE_RATE_MAIN * factoryDiscount)
      }
    }
  )
})
