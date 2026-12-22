import {
  getFactoryDiscountPercentage,
  WHOLESALE_RATE_MAIN
} from '@/utility/process/tableEntry/getProjectFileTableEntryList'
import { getHeightIndex } from '@renderer/utility/process/tableEntry/shared/getHeightIndex'
import { getWidthIndex } from '@renderer/utility/process/tableEntry/shared/getWidthIndex'
import { getToNearest } from '@renderer/utility/process/tableEntry/shared/roundMeasurementUp'
import { isKineticsRollerPricingSchedule } from '@shared/types/pricing/kineticsRoller.types'
import { PricingSchedule } from '@shared/types/pricing/pricingSchedule.types'
import { FactoryDiscount } from '@shared/types/process/Discount.types'

export function getKineticsRollerDimensionCost(
  width: number,
  height: number,
  fabricMultiplier: number,
  factoryDiscount: FactoryDiscount,
  pricingSchedule: PricingSchedule
) {
  if (!isKineticsRollerPricingSchedule(pricingSchedule))
    throw new Error('Kinetics Roller Pricing Schedule required for dimension cost')

  if (!isDimensionInputValid(width)) throw new Error(`width: ${width} is invalid`)
  if (!isDimensionInputValid(height)) throw new Error(`height: ${height} is invalid`)

  if (typeof fabricMultiplier !== 'number' || fabricMultiplier <= 0)
    throw new Error(`fabric multiplier: ${fabricMultiplier} is invalid`)

  const toNearest = getToNearest('Kinetics Blockout Roller Blind')

  const widthIndex = getWidthIndex(width, toNearest, pricingSchedule)
  if (typeof widthIndex === 'undefined') throw new Error(`width: ${width} is out of range`)

  const heightIndex = getHeightIndex(height, toNearest, pricingSchedule)
  if (typeof heightIndex === 'undefined') throw new Error(`height: ${height} is out of range`)

  const { data } = pricingSchedule.dimension

  const dimensionCost = data[heightIndex][widthIndex]
  if (dimensionCost === 0 || typeof dimensionCost === 'undefined')
    throw new Error(`unable to retrieve dimension cost for ${width}x${height}`)

  const cost = dimensionCost * fabricMultiplier * WHOLESALE_RATE_MAIN
  const netPrice = cost * getFactoryDiscountPercentage(factoryDiscount)

  return { cost, netPrice }
}

function isDimensionInputValid(input: number) {
  if (typeof input !== 'number') return false
  if (input <= 0) return false

  return true
}
