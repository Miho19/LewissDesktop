import { describe, it, expect } from 'vitest'
import { getExamplePricingSchedule } from '../utility'
import { getSantaFeShutterControlCost } from '@/utility/process/tableEntry/santaFeShutter/getSantaFeShutterControlCost'

const controlInput: {
  control: string
  expected: number | undefined
}[] = [
  { control: '', expected: 0 },
  { control: ' ', expected: 0 },
  { control: 'asdasdas', expected: undefined },
  { control: 'Lithium Smart Motor', expected: 334 }
]

describe('getSantaFeShutterControlCost', () => {
  const pricingSchedule = getExamplePricingSchedule('Santa Fe Normandy Shutter')

  it.each(controlInput)(
    "Given the control: $control should return '$expected' ",
    ({ control, expected }) => {
      const result = getSantaFeShutterControlCost(control, pricingSchedule)

      if (typeof expected === 'undefined') {
        expect(result).toBeUndefined()
      } else {
        expect(result).toBeCloseTo(expected)
      }
    }
  )
})
