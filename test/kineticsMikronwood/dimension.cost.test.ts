import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import { WHOLESALE_RATE_MAIN } from '@/utility/process/tableEntry/getProjectFileTableEntryList'
import { FactoryDiscount } from '@shared/types/process/Discount.types'
import { getKineticsMikronwoodDimensionCost } from '@/utility/process/tableEntry/kineticsMikronwood/getKineticsMikronwoodDimensionCost'

const dimensionInput: {
  width: number
  height: number
  butting: string
  discount: FactoryDiscount
  expected: number | undefined
}[] = [
  {
    width: 1200,
    height: 900,
    discount: 'none',
    expected: 527.661232976999 * WHOLESALE_RATE_MAIN,
    butting: ''
  },

  {
    width: 1200,
    height: 900,
    discount: 'none',
    expected: 527.661232976999 * 2.1 * WHOLESALE_RATE_MAIN,
    butting: 'LHS / 1'
  },

  {
    width: 1200,
    height: 900,
    discount: 'none',
    expected: 527.661232976999 * 1 * WHOLESALE_RATE_MAIN,
    butting: 'RHS / 1'
  },

  {
    width: 1199,
    height: 900,
    discount: 'none',
    expected: 527.661232976999 * WHOLESALE_RATE_MAIN,
    butting: ''
  },
  {
    width: 1101,
    height: 900,
    discount: 'none',
    expected: 527.661232976999 * WHOLESALE_RATE_MAIN,
    butting: ''
  },
  {
    width: 1200,
    height: 899,
    discount: 'none',
    expected: 527.661232976999 * WHOLESALE_RATE_MAIN,
    butting: ''
  },
  {
    width: 1200,
    height: 801,
    discount: 'none',
    expected: 527.661232976999 * WHOLESALE_RATE_MAIN,
    butting: ''
  },
  {
    width: 0,
    height: 900,
    discount: 'none',
    expected: undefined,
    butting: ''
  },
  {
    width: -1,
    height: 900,
    discount: 'none',
    expected: undefined,
    butting: ''
  },
  {
    width: 1200,
    height: 0,
    discount: 'none',
    expected: undefined,
    butting: ''
  },
  {
    width: 1200,
    height: -1,
    discount: 'none',
    expected: undefined,
    butting: ''
  }
]

describe('getKineticsMikronwoodDimensionCost', () => {
  const pricingSchedule = getExamplePricingSchedule('Kinetics Mikronwood 50mm Venetian')

  it.each(dimensionInput)(
    'Given the dimensions ($width x $height) with butting $butting at discount $discount should return $expected',
    ({ width, height, butting, discount, expected }) => {
      if (typeof expected === 'undefined') {
        expect(() =>
          getKineticsMikronwoodDimensionCost(width, height, butting, discount, pricingSchedule)
        ).toThrow()
      } else {
        const result = getKineticsMikronwoodDimensionCost(
          width,
          height,
          butting,
          discount,
          pricingSchedule
        )
        expect(result.cost).toBeCloseTo(expected)
      }
    }
  )
})
