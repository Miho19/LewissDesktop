import { getFactoryDiscountPercentage, WHOLESALE_RATE_MAIN } from '@/utility/process/tableEntry'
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
  if (!isKineticsRollerPricingSchedule(pricingSchedule)) return undefined

  if (width <= 0 || height <= 0) return undefined
  if (typeof fabricMultiplier !== 'number' || fabricMultiplier <= 0) return undefined

  const toNearest = getToNearest('Kinetics Blockout Roller Blind')

  const widthIndex = getWidthIndex(width, toNearest, pricingSchedule)
  if (typeof widthIndex === 'undefined') return undefined

  const heightIndex = getHeightIndex(height, toNearest, pricingSchedule)
  if (typeof heightIndex === 'undefined') return undefined

  const { data } = pricingSchedule.dimension

  const dimensionCost = data[heightIndex][widthIndex]
  if (dimensionCost === 0 || typeof dimensionCost === 'undefined') return undefined

  const cost = dimensionCost * fabricMultiplier * WHOLESALE_RATE_MAIN
  const netPrice = cost * getFactoryDiscountPercentage(factoryDiscount)

  return { cost, netPrice }
}
