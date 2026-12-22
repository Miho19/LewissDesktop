import {
  isKineticsCellularPricingSchedule,
  KineticsCellularPricingSchedule
} from '@shared/types/pricing/kineticsCellular.types'
import { PricingSchedule } from '@shared/types/pricing/pricingSchedule.types'
import { KineticsCellularSideChannelColourOption } from '@shared/types/spec/kineticsCellular.types'
import { roundMeasurementUp } from '@renderer/utility/process/tableEntry/shared/roundMeasurementUp'
import {
  getFactoryDiscountPercentage,
  WHOLESALE_RATE_MAIN
} from '@/utility/process/tableEntry/getProjectFileTableEntryList'
import { FactoryDiscount } from '@shared/types/process/Discount.types'

export function getKineticsCellularSideChannelCost(
  height: number,
  sideChannelColour: string,
  factoryDiscount: FactoryDiscount,
  pricingSchedule: PricingSchedule
) {
  if (!isKineticsCellularPricingSchedule(pricingSchedule))
    throw new Error('Kinetics Cellular Pricing Schedule required for side channel cost')

  if (!isHeightValid(height)) throw new Error(`height: ${height} is not valid`)
  if (!isSideChannelColourValid(sideChannelColour))
    throw new Error(`side channel colour ${sideChannelColour} is not valid`)
  if (!isSideChannelColourOptionValid(sideChannelColour))
    throw new Error(`${sideChannelColour} is not a valid option`)
  if (isSideChannelColourNone(sideChannelColour)) return { cost: 0, netPrice: 0 }

  const colourSurchage = getColourSurcharge(sideChannelColour, pricingSchedule)
  const costPerMetreHeight = getCostPerMetreHeight(height, pricingSchedule)

  const cost = (costPerMetreHeight + colourSurchage) * WHOLESALE_RATE_MAIN
  const netPrice = cost * getFactoryDiscountPercentage(factoryDiscount)

  return { cost, netPrice }
}

function isHeightValid(height: number) {
  if (height == null) return false
  if (height <= 0) return false
  return true
}

function isSideChannelColourNone(sideChannelColour: string) {
  return sideChannelColour.localeCompare('none', undefined, { sensitivity: 'base' }) === 0
}

function isSideChannelColourValid(sideChannelColour: string) {
  if (!sideChannelColour) return false
  if (sideChannelColour.trim().length === 0) return false
  return true
}

function isSideChannelColourOptionValid(sideChannelColour: string) {
  const sideChannelColourAdjusted = sideChannelColour.trim()

  const found = KineticsCellularSideChannelColourOption.find(
    (c) => c.localeCompare(sideChannelColourAdjusted, undefined, { sensitivity: 'base' }) === 0
  )

  return typeof found !== 'undefined'
}

function getColourSurcharge(
  sideChannelColour: string,
  pricingSchedule: KineticsCellularPricingSchedule
) {
  if (sideChannelColour.localeCompare('custom', undefined, { sensitivity: 'base' }) !== 0) return 0

  return pricingSchedule.sideChannelCustomColourSurcharge
}

function getCostPerMetreHeight(height: number, pricingSchedule: KineticsCellularPricingSchedule) {
  const heightAdjusted = roundMeasurementUp(height) / 1000
  const perMCost = pricingSchedule.sideChannelCostPerMetreHeight

  return heightAdjusted * perMCost
}
