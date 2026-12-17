import { WHOLESALE_RATE_MAIN } from '@/utility/process/tableEntry'
import {
  isKineticsMikronwoodPricingSchedule,
  KineticsMikronwoodPricingSchedule
} from '@shared/types/pricing/kineticsMikronwood.types'
import { PricingSchedule } from '@shared/types/pricing/pricingSchedule.types'
import { ProcessSheetFactoryDiscount } from '@shared/types/process/SubmitSheet.types'
import { VenetianSpec } from '@shared/types/spec/venetian.types'

export function getKineticsMikronwoodHoldDownBracketCost(
  holdDownBracket: string,
  factoryDiscount: ProcessSheetFactoryDiscount,
  pricingSchedule: PricingSchedule
) {
  if (!isKineticsMikronwoodPricingSchedule(pricingSchedule))
    throw new Error('Kinetics Mikronwood Pricing Schedule required for hold down bracket cost')
  if (!isInputValid(holdDownBracket))
    throw new Error(`hold down bracket:${holdDownBracket} is not valid input`)
  if (holdDownBracket.trim().length === 0) return { cost: 0, netPrice: 0 }

  const holdDownBracketCost = getCost(holdDownBracket, pricingSchedule)
  if (typeof holdDownBracketCost === 'undefined')
    throw new Error(`failed to retrieve cost of ${holdDownBracket}`)

  const cost = holdDownBracketCost * WHOLESALE_RATE_MAIN
  const netPrice = 0

  return { cost, netPrice }
}

function isInputValid(fascia: string) {
  if (typeof fascia !== 'string') return false
  return true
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

  return undefined
}
