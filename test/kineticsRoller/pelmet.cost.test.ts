import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import { getKineticsRollerPelmetCost } from '@renderer/utility/process/tableEntry/kineticsRoller'
import {
  getFactoryDiscountPercentage,
  WHOLESALE_RATE_MAIN
} from '@/utility/process/tableEntry/getProjectFileTableEntryList'
import { FactoryDiscount } from '@shared/types/process/Discount.types'

/**
 *  add these in later
 * 
 *  [1260, "110mm - Inside", 69.49],
    [1000, "110mm - Inside", 46.33],
    [240, "110mm - Inside", 46.33],
    [5000, "110mm - Inside", 231.64],
    [1260, "160mm - Outside", 142.84],
    [1000, "160mm - Outside", 95.23],
    [240, "160mm - Outside", 95.23],
 * 
 */

const petlmetInput: {
  width: number
  pelmet: string
  discount: FactoryDiscount
  expected: number | undefined
}[] = [
  {
    width: 1200,
    pelmet: '110 - inside',
    expected: 57.91,
    discount: 'none'
  },
  {
    width: 0,
    pelmet: '110 - Inside',
    expected: undefined,
    discount: 'none'
  },

  {
    width: -1,
    pelmet: '110 - inside',
    expected: undefined,
    discount: 'none'
  },
  {
    width: 10000,
    pelmet: '110 - inside',
    expected: undefined,
    discount: 'none'
  },

  {
    width: 1200,
    pelmet: '110',
    expected: undefined,
    discount: 'none'
  },

  {
    width: 1200,
    pelmet: 'I/S',
    expected: undefined,
    discount: 'none'
  },

  {
    width: 1200,
    pelmet: '',
    expected: 0,
    discount: 'none'
  },

  {
    width: 1200,
    pelmet: '  ',
    expected: 0,
    discount: 'none'
  },

  {
    width: 1200,
    pelmet: ' I/S',
    expected: undefined,
    discount: 'none'
  },

  {
    width: 1200,
    pelmet: '110  ',
    expected: undefined,
    discount: 'none'
  },
  {
    width: 240,
    pelmet: '110 - inside',
    expected: 46.33,
    discount: 'none'
  },
  {
    width: 1200,
    pelmet: '150 - inside',
    expected: undefined,
    discount: 'none'
  }
]

describe('getKineticsRollerPelmetCost', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics Blockout Roller Blind')

  it.each(petlmetInput)(
    'given the width $width with pelmet $pelmet at discount $discount should return $expected',
    ({ width, pelmet, discount, expected }) => {
      const factoryDiscount = getFactoryDiscountPercentage(discount)

      if (typeof expected === 'undefined') {
        expect(() => getKineticsRollerPelmetCost(width, pelmet, 'none', pricingSchedule)).toThrow()
      } else {
        const result = getKineticsRollerPelmetCost(width, pelmet, 'none', pricingSchedule)
        expect(result.cost).toBeCloseTo(expected * WHOLESALE_RATE_MAIN)

        expect(result.netPrice).toBeCloseTo(expected * WHOLESALE_RATE_MAIN * factoryDiscount)
      }
    }
  )
})
