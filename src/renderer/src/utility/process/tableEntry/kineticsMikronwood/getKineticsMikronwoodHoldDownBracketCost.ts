import {
  getFactoryDiscountPercentage,
  WHOLESALE_RATE_MAIN
} from '@/utility/process/tableEntry/getProjectFileTableEntryList'
import {
  isKineticsMikronwoodPricingSchedule,
  KineticsMikronwoodPricingSchedule
} from '@shared/types/pricing/kineticsMikronwood.types'
import { PricingSchedule } from '@shared/types/pricing/pricingSchedule.types'
import { FactoryDiscount } from '@shared/types/process/Discount.types'
import { VenetianSpec } from '@shared/types/spec/venetian.types'

export const kineticsMikronwoodHoldDownBracketOption = ['none', 'antique brass'] as const

export function getKineticsMikronwoodHoldDownBracketCost(
  holdDownBracket: string,
  factoryDiscount: FactoryDiscount,
  pricingSchedule: PricingSchedule
) {
  if (!isKineticsMikronwoodPricingSchedule(pricingSchedule))
    throw new Error('Kinetics Mikronwood Pricing Schedule required for hold down bracket cost')
  if (!isInputValid(holdDownBracket))
    throw new Error(`hold down bracket:${holdDownBracket} is not valid input`)
  if (isNone(holdDownBracket)) return { cost: 0, netPrice: 0 }

  const holdDownBracketCost = getCost(holdDownBracket, pricingSchedule)
  if (typeof holdDownBracketCost === 'undefined')
    throw new Error(`failed to retrieve cost of ${holdDownBracket}`)

  const cost = holdDownBracketCost * WHOLESALE_RATE_MAIN
  const netPrice = cost * getFactoryDiscountPercentage(factoryDiscount)

  return { cost, netPrice }
}

function isInputValid(holdDownBracket: string) {
  if (typeof holdDownBracket !== 'string') return false
  if (holdDownBracket.trim().length === 0) return false
  return true
}

function isNone(holdDownBracket: string) {
  if (holdDownBracket.trim().localeCompare('none', undefined, { sensitivity: 'base' }) === 0)
    return true
  return false
}

function getCost(query: string, pricingSchedule: KineticsMikronwoodPricingSchedule) {
  const { holdDownBracket } = pricingSchedule

  if (holdDownBracket.name.localeCompare(query, undefined, { sensitivity: 'base' }) !== 0)
    return undefined

  return holdDownBracket.cost
}

export function getKineticsMikronwoodHoldDownBracket(spec: VenetianSpec) {
  const { holdDownBrackets } = spec
  if (typeof holdDownBrackets === 'boolean' && holdDownBrackets) return 'Antique Brass'

  return 'None'
}
