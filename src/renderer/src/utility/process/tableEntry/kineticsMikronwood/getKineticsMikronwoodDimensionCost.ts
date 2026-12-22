import {
  getFactoryDiscountPercentage,
  WHOLESALE_RATE_MAIN
} from '@/utility/process/tableEntry/getProjectFileTableEntryList'
import { getHeightIndex } from '@/utility/process/tableEntry/shared/getHeightIndex'
import { getWidthIndex } from '@/utility/process/tableEntry/shared/getWidthIndex'
import { getToNearest } from '@/utility/process/tableEntry/shared/roundMeasurementUp'
import {
  isKineticsMikronwoodPricingSchedule,
  KineticsMikronwoodPricingSchedule
} from '@shared/types/pricing/kineticsMikronwood.types'
import { PricingSchedule } from '@shared/types/pricing/pricingSchedule.types'
import { FactoryDiscount } from '@shared/types/process/Discount.types'

export function getKineticsMikronwoodDimensionCost(
  width: number,
  height: number,
  butting: string,
  factoryDiscount: FactoryDiscount,
  pricingSchedule: PricingSchedule
) {
  if (!isKineticsMikronwoodPricingSchedule(pricingSchedule))
    throw new Error('Kinetics Mikronwood Pricing Schedule required for dimension cost')
  if (!isInputValid(width)) throw new Error('width is not valid')
  if (!isInputValid(height)) throw new Error('height is not valid')

  const toNearest = getToNearest('Kinetics Mikronwood 50mm Venetian')
  const widthIndex = getWidthIndex(width, toNearest, pricingSchedule)
  if (typeof widthIndex === 'undefined') throw new Error(`width: ${width} is out of range`)

  const heightIndex = getHeightIndex(height, toNearest, pricingSchedule)
  if (typeof heightIndex === 'undefined') throw new Error(`height: ${height} is out of range`)

  const buttingMultiplier = getButtingMultiplier(butting, pricingSchedule)

  const cost =
    pricingSchedule.dimension.data[heightIndex][widthIndex] *
    WHOLESALE_RATE_MAIN *
    buttingMultiplier

  const netPrice = cost * getFactoryDiscountPercentage(factoryDiscount)

  return { cost, netPrice }
}

function isInputValid(input: number) {
  if (typeof input !== 'number') return false
  if (input <= 0) return false

  return true
}

function getButtingMultiplier(butting: string, pricingSchedule: KineticsMikronwoodPricingSchedule) {
  const { buttingMultiplier } = pricingSchedule

  if (!butting.toLocaleLowerCase().includes('lhs')) return 1

  return buttingMultiplier.cost
}
