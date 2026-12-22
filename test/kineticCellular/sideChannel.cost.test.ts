import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import {
  getFactoryDiscountPercentage,
  WHOLESALE_RATE_MAIN
} from '@/utility/process/tableEntry/getProjectFileTableEntryList'
import { FactoryDiscount } from '@shared/types/process/Discount.types'
import { getKineticsCellularSideChannelCost } from '@/utility/process/tableEntry/kineticsCellular/getKineticsCellularSideChannelCost'

const sideChannelInput: {
  height: number
  sideChannelColour: string
  discount: FactoryDiscount
  expected: number | undefined
}[] = [
  { height: 0, sideChannelColour: 'None', discount: 'none', expected: undefined },
  { height: 1200, sideChannelColour: ' ', discount: 'none', expected: undefined },
  { height: 1200, sideChannelColour: '', discount: 'none', expected: undefined },
  { height: -1, sideChannelColour: 'Custom', discount: 'none', expected: undefined },
  { height: 1200, sideChannelColour: 'anything', discount: 'none', expected: undefined },
  { height: 1200, sideChannelColour: 'WhIte', discount: 'none', expected: 150 },
  { height: 1200, sideChannelColour: 'custom', discount: 'none', expected: 150 + 103 },
  { height: 1200, sideChannelColour: 'None', discount: 'none', expected: 0 },
  { height: 1200, sideChannelColour: 'cUsTom', discount: 'none', expected: 150 + 103 }
]

describe('getKineticsCellularSideChannelCost', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics 10mm Cellular Blind')

  it.each(sideChannelInput)(
    'given the height $height with colour $sideChannelColour discounted at $discount expect $expected',
    ({ height, sideChannelColour, discount, expected }) => {
      const factoryDiscount = getFactoryDiscountPercentage(discount)

      if (typeof expected === 'undefined') {
        expect(() =>
          getKineticsCellularSideChannelCost(height, sideChannelColour, discount, pricingSchedule)
        ).toThrow()
      } else {
        const result = getKineticsCellularSideChannelCost(
          height,
          sideChannelColour,
          discount,
          pricingSchedule
        )
        expect(result?.cost).toBeCloseTo(expected * WHOLESALE_RATE_MAIN)
        expect(result.netPrice).toBeCloseTo(expected * WHOLESALE_RATE_MAIN * factoryDiscount)
      }
    }
  )
})
