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

export const kineticsMikronwoodFasciaOption = ['None', 'flat', 'colonial'] as const

export function getKineticsMikronwoodFasciaCost(
  fascia: string,
  factoryDiscount: FactoryDiscount,
  pricingSchedule: PricingSchedule
) {
  if (!isKineticsMikronwoodPricingSchedule(pricingSchedule))
    throw new Error('Kinetics Mikronwood Pricing Schedule required for fascia cost')

  if (!isInputValid(fascia)) throw new Error(`fascia:${fascia} is not valid input`)
  if (isNone(fascia)) return { cost: 0, netPrice: 0 }

  const fasciaCost = getCost(fascia, pricingSchedule)
  if (typeof fasciaCost === 'undefined') throw new Error(`failed to retrieve cost of ${fascia}`)

  const cost = fasciaCost * WHOLESALE_RATE_MAIN
  const netPrice = cost * getFactoryDiscountPercentage(factoryDiscount)

  return { cost, netPrice }
}

function isInputValid(fascia: string) {
  if (typeof fascia !== 'string') return false
  if (fascia.trim().length === 0) return false
  return true
}

function isNone(fascia: string) {
  if (fascia.trim().localeCompare('none', undefined, { sensitivity: 'base' }) === 0) return true
  return false
}

function getCost(query: string, pricingSchedule: KineticsMikronwoodPricingSchedule) {
  const { fascia } = pricingSchedule
  const found = fascia.find(
    (f) => f.id.localeCompare(query, undefined, { sensitivity: 'base' }) === 0
  )

  if (typeof found === 'undefined') return undefined

  return found.cost
}

export function getKineticsMikronwoodFascia(spec: VenetianSpec) {
  const { fasciaColonialReturns, fasciaFlatReturns } = spec
  if (typeof fasciaColonialReturns === 'boolean' && fasciaColonialReturns) return 'Colonial'

  if (typeof fasciaFlatReturns === 'boolean' && fasciaFlatReturns) return 'Flat'

  return 'None'
}
