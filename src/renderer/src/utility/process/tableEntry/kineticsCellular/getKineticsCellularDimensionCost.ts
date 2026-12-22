import {
  isKineticsCellularPricingSchedule,
  KineticsCellularPricingSchedule
} from '@shared/types/pricing/kineticsCellular.types'
import { PricingSchedule } from '@shared/types/pricing/pricingSchedule.types'
import { getHeightIndex } from '@renderer/utility/process/tableEntry/shared/getHeightIndex'
import { getWidthIndex } from '@renderer/utility/process/tableEntry/shared/getWidthIndex'
import { getFabricOpacity } from '@renderer/utility/process/tableEntry/kineticsCellular/getKineticsCellularTableEntry'
import { getToNearest } from '@renderer/utility/process/tableEntry/shared/roundMeasurementUp'
import {
  getFactoryDiscountPercentage,
  WHOLESALE_RATE_MAIN
} from '@/utility/process/tableEntry/getProjectFileTableEntryList'
import { FactoryDiscount } from '@shared/types/process/Discount.types'

export function getKineticsCellularDimensionCost(
  width: number,
  height: number,
  fabricName: string,
  factoryDiscount: FactoryDiscount,
  pricingSchedule: PricingSchedule
) {
  if (!isKineticsCellularPricingSchedule(pricingSchedule))
    throw new Error('Kinetics Cellular Pricing Schedule required for dimension cost')

  if (!isDimensionInputValid(width)) throw new Error('width is not valid')
  if (!isDimensionInputValid(height)) throw new Error('height is not valid')

  const toNearest = getToNearest('Kinetics 10mm Cellular Blind')

  const widthIndex = getWidthIndex(width, toNearest, pricingSchedule)
  if (typeof widthIndex === 'undefined') throw new Error(`width: ${width} is out of range`)

  const heightIndex = getHeightIndex(height, toNearest, pricingSchedule)
  if (typeof heightIndex === 'undefined') throw new Error(`height: ${height} is out of range`)

  const { data } = pricingSchedule.dimension

  const dimensionCost = data[heightIndex][widthIndex]
  if (dimensionCost === 0 || typeof dimensionCost === 'undefined')
    throw new Error(`unable to retrieve dimension cost for ${width}x${height}`)

  const multiplier = getMultiplier(fabricName, pricingSchedule)
  if (typeof multiplier === 'undefined')
    throw new Error(`${fabricName} is not a valid fabric opacity type`)

  const cost = dimensionCost * multiplier * WHOLESALE_RATE_MAIN
  const netPrice = cost * getFactoryDiscountPercentage(factoryDiscount)
  return { cost, netPrice }
}

function getMultiplier(fabricName: string, pricingSchedule: KineticsCellularPricingSchedule) {
  const opacity = getFabricOpacity(fabricName)
  if (typeof opacity === 'undefined') return undefined

  if (opacity.localeCompare('translucent', undefined, { sensitivity: 'base' }) === 0) return 1

  return pricingSchedule.blockoutMultiplier
}

function isDimensionInputValid(input: number) {
  if (typeof input !== 'number') return false
  if (input <= 0) return false

  return true
}
