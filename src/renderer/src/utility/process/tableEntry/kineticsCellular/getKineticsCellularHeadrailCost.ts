import {
  getFactoryDiscountPercentage,
  WHOLESALE_RATE_MAIN
} from '@/utility/process/tableEntry/getProjectFileTableEntryList'
import { isKineticsCellularPricingSchedule } from '@shared/types/pricing/kineticsCellular.types'
import { PricingSchedule } from '@shared/types/pricing/pricingSchedule.types'
import { FactoryDiscount } from '@shared/types/process/Discount.types'

export function getKineticsCellularHeadrailCost(
  headrailColour: string,
  factoryDiscount: FactoryDiscount,
  pricingSchedule: PricingSchedule
) {
  if (!isKineticsCellularPricingSchedule(pricingSchedule))
    throw new Error('Kinetics Cellular Pricing Schedule required for headrail cost')
  if (!isHeadrailColourValid(headrailColour))
    throw new Error(`headrail colour ${headrailColour} is not valid input`)

  const { headRailCustomColourSurcharge } = pricingSchedule

  if (!isCustom(headrailColour)) return { cost: 0, netPrice: 0 }

  const customColourCost = headRailCustomColourSurcharge * WHOLESALE_RATE_MAIN
  const netPrice = customColourCost * getFactoryDiscountPercentage(factoryDiscount)
  return { cost: customColourCost, netPrice }
}

function isHeadrailColourValid(headrailColour: string) {
  if (!headrailColour) return false
  if (headrailColour.trim().length === 0) return false

  return true
}

function isCustom(headrailColour: string) {
  return headrailColour.localeCompare('custom', undefined, { sensitivity: 'base' }) === 0
}
