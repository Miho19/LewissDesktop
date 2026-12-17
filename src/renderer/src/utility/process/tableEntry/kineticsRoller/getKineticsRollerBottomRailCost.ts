import { PricingSchedule } from '@shared/types/pricing/pricingSchedule.types'
import {
  isKineticsRollerPricingSchedule,
  KineticsRollerPricingSchedule
} from '@shared/types/pricing/kineticsRoller.types'
import { roundMeasurementUp } from '@renderer/utility/process/tableEntry/shared/roundMeasurementUp'
import { KineticsRollerSpec } from '@shared/types/spec/kineticsRoller.types'
import { getFactoryDiscountPercentage, WHOLESALE_RATE_MAIN } from '@/utility/process/tableEntry'
import { FactoryDiscount } from '@shared/types/process/Discount.types'

export function getKineticsRollerBottomRailCost(
  width: number,
  bottomRail: string,
  factoryDiscount: FactoryDiscount,
  pricingSchedule: PricingSchedule
) {
  if (!isKineticsRollerPricingSchedule(pricingSchedule)) return undefined
  if (!isWidthValid(width)) return undefined
  const splitBottomRail = destructureBottomRail(bottomRail)
  if (typeof splitBottomRail === 'undefined') return undefined
  const { type, colour } = splitBottomRail
  if (!isBottomRailTypeValid(type) || !isBottomRailColourValid(colour)) return undefined

  const baseCost = getBottomRailTypeCost(width, type, pricingSchedule)
  if (typeof baseCost === 'undefined') return undefined

  const colourCost = getColourCost(colour, pricingSchedule)

  const cost = (baseCost + colourCost) * WHOLESALE_RATE_MAIN
  const netPrice = cost * getFactoryDiscountPercentage(factoryDiscount)

  return { cost, netPrice }
}

function destructureBottomRail(bottomRail: string): { type: string; colour: string } | undefined {
  const split = bottomRail.split('-').map((b) => b.trim())
  if (split.length !== 2) return undefined

  return { type: split[0], colour: split[1] }
}

export function getKineticsRollerBottomRail(spec: KineticsRollerSpec) {
  const { bottomRailType, bottomRailColour } = spec
  return `${bottomRailType} - ${bottomRailColour}`
}

function isWidthValid(width: number) {
  if (!width) return false
  if (width <= 0 || width >= 5000) return false
  return true
}

function isBottomRailTypeValid(bottomRailType: string) {
  if (!bottomRailType) return false
  if (bottomRailType.trim().length === 0) return false

  return true
}

function isBottomRailColourValid(bottomRailColour: string) {
  if (!bottomRailColour) return false
  if (bottomRailColour.trim().length === 0) return false

  return true
}

function getBottomRailTypeCost(
  width: number,
  bottomRailType: string,
  pricingSchedule: KineticsRollerPricingSchedule
) {
  const bottomRailTypeOptions = pricingSchedule.bottomRail.cost

  const found = bottomRailTypeOptions.find(
    (b) => b.name.localeCompare(bottomRailType, undefined, { sensitivity: 'base' }) === 0
  )
  if (typeof found === 'undefined') return undefined

  const widthAdjusted = roundMeasurementUp(width)

  return found.cost * (widthAdjusted / 1000)
}

function getColourCost(bottomRailColour: string, pricingSchedule: KineticsRollerPricingSchedule) {
  if (!bottomRailColour.trim().toLocaleLowerCase().includes('custom')) return 0

  return pricingSchedule.bottomRail.customColour.cost
}
