import {
  getFactoryDiscountPercentage,
  WHOLESALE_RATE_MAIN
} from '@/utility/process/tableEntry/getProjectFileTableEntryList'
import {
  isKineticsRollerPricingSchedule,
  KineticsRollerPricingSchedule
} from '@shared/types/pricing/kineticsRoller.types'
import { PricingSchedule } from '@shared/types/pricing/pricingSchedule.types'
import { FactoryDiscount } from '@shared/types/process/Discount.types'
import {
  KineticsRollerConnectedBracketOption,
  KineticsRollerSpec
} from '@shared/types/spec/kineticsRoller.types'

// if the bracket is connected it must be butting blind to get a price
// the price is then only added to lhs blind

export function getKineticsRollerBracketCost(
  bracket: string,
  butting: string,
  factoryDiscount: FactoryDiscount,
  pricingSchedule: PricingSchedule
) {
  if (!isKineticsRollerPricingSchedule(pricingSchedule))
    throw new Error('Kinetics Pricing Schedule required for bracket cost')

  if (isBracketConnected(bracket)) {
    if (butting.toLocaleLowerCase().includes('rhs')) return { cost: 0, netPrice: 0 }

    if (!butting.toLocaleLowerCase().includes('lhs')) return { cost: 0, netPrice: 0 }
  }

  const cost = getBracketCost(bracket, pricingSchedule) * WHOLESALE_RATE_MAIN
  const netPrice = cost * getFactoryDiscountPercentage(factoryDiscount)
  return { cost, netPrice }
}

function isBracketConnected(bracket: string) {
  const { size } = destructureBracket(bracket)

  const found = KineticsRollerConnectedBracketOption.find(
    (option) => option.localeCompare(size, undefined, { sensitivity: 'base' }) === 0
  )

  return typeof found !== 'undefined'
}

export function getKineticsRollerBracket(spec: KineticsRollerSpec) {
  const { inlineBracket, intermediateBracket, bracketColour: colour } = spec
  let size = `40mm` // measure pro does not supply the bracket type currently

  if (inlineBracket) {
    size = 'Inline'
  } else if (intermediateBracket) {
    size = 'Intermediate'
  }

  return `${size} - ${colour}`
}

function destructureBracket(bracket: string): { size: string; colour: string } {
  if (typeof bracket === 'undefined') throw new Error('Brackeet is undefined')
  const split = bracket.split('-')

  if (split.length !== 2) throw new Error('Incorrect bracket structure')

  const [size, colour] = [split[0].trim(), split[1].trim()]

  if (size.length === 0) throw new Error('Invalid bracket size')
  if (colour.length === 0) throw new Error('Invalid bracket colour')

  return { size, colour }
}

function getBracketCost(bracketString: string, pricingSchedule: KineticsRollerPricingSchedule) {
  const { size } = destructureBracket(bracketString)

  const { bracket } = pricingSchedule
  if (typeof bracket === 'undefined')
    throw new Error('Bracket type was not found in pricing schedule')

  const bracketCost = bracket.find(
    (b) => b.name.localeCompare(size, undefined, { sensitivity: 'base' }) === 0
  )

  if (typeof bracketCost === 'undefined') return 0

  return bracketCost.cost
}
