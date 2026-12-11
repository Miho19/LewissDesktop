import { WHOLESALE_RATE_MAIN } from '@/utility/process/tableEntry'
import { getHeightIndex } from '@renderer/utility/process/tableEntry/shared/getHeightIndex'
import { getWidthIndex } from '@renderer/utility/process/tableEntry/shared/getWidthIndex'
import { getToNearest } from '@renderer/utility/process/tableEntry/shared/roundMeasurementUp'
import { isKineticsRollerPricingSchedule } from '@shared/types/pricing/kineticsRoller.types'
import { PricingSchedule } from '@shared/types/pricing/pricingSchedule.types'
import { ProcessSheetFactoryDiscount } from '@shared/types/process/SubmitSheet.types'

export function getKineticsRollerDimensionCost(
  width: number,
  height: number,
  fabricMultiplier: number,
  factoryDiscount: ProcessSheetFactoryDiscount,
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
  const netPrice = factoryDiscount.toLocaleLowerCase() === 'none' ? 0 : 1

  return { cost: cost, netPrice: netPrice }
}
