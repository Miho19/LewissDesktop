import {
  isKineticsCellularPricingSchedule,
  KineticsCellularPricingSchedule
} from '@shared/types/pricing/kineticsCellular.types'
import { PricingSchedule } from '@shared/types/pricing/pricingSchedule.types'
import { getHeightIndex } from '@renderer/utility/process/tableEntry/shared/getHeightIndex'
import { getWidthIndex } from '@renderer/utility/process/tableEntry/shared/getWidthIndex'
import { getFabricOpacity } from '@renderer/utility/process/tableEntry/kineticsCellular/getKineticsCellularTableEntry'
import { getToNearest } from '@renderer/utility/process/tableEntry/shared/roundMeasurementUp'
import { WHOLESALE_RATE_MAIN } from '@/utility/process/tableEntry'
import { ProcessSheetFactoryDiscount } from '@shared/types/process/SubmitSheet.types'

export function getKineticsCellularDimensionCost(
  width: number,
  height: number,
  fabricName: string,
  _factoryDiscount: ProcessSheetFactoryDiscount,
  pricingSchedule: PricingSchedule
) {
  if (!isKineticsCellularPricingSchedule(pricingSchedule)) return undefined

  if (width <= 0 || height <= 0) return undefined

  const toNearest = getToNearest('Kinetics 10mm Cellular Blind')

  const widthIndex = getWidthIndex(width, toNearest, pricingSchedule)
  if (typeof widthIndex === 'undefined') return undefined

  const heightIndex = getHeightIndex(height, toNearest, pricingSchedule)
  if (typeof heightIndex === 'undefined') return undefined

  const { data } = pricingSchedule.dimension

  const dimensionCost = data[heightIndex][widthIndex]
  if (dimensionCost === 0 || typeof dimensionCost === 'undefined') return undefined

  const multiplier = getMultiplier(fabricName, pricingSchedule)
  if (typeof multiplier === 'undefined') return undefined

  const cost = dimensionCost * multiplier * WHOLESALE_RATE_MAIN
  const netPrice = 0
  return { cost, netPrice }
}

function getMultiplier(fabricName: string, pricingSchedule: KineticsCellularPricingSchedule) {
  const opacity = getFabricOpacity(fabricName)
  if (typeof opacity === 'undefined') return undefined

  if (opacity.localeCompare('translucent', undefined, { sensitivity: 'base' }) === 0) return 1

  return pricingSchedule.blockoutMultiplier
}
