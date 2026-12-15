import { WHOLESALE_RATE_MAIN } from '@/utility/process/tableEntry'
import {
  isKineticsMikronwoodPricingSchedule,
  KineticsMikronwoodPricingSchedule
} from '@shared/types/pricing/kineticsMikronwood.types'
import { PricingSchedule } from '@shared/types/pricing/pricingSchedule.types'
import { ProcessSheetFactoryDiscount } from '@shared/types/process/SubmitSheet.types'
import { VenetianSpec } from '@shared/types/spec/venetian.types'

export function getKineticsMikronwoodFasciaCost(
  fascia: string,
  factoryDiscount: ProcessSheetFactoryDiscount,
  pricingSchedule: PricingSchedule
) {
  if (!isKineticsMikronwoodPricingSchedule(pricingSchedule)) return undefined
  if (!isInputValid(fascia)) return undefined
  if (fascia.trim().length === 0) return { cost: 0, netPrice: 0 }

  const fasciaCost = getCost(fascia, pricingSchedule)
  if (typeof fasciaCost === 'undefined') return undefined

  const cost = fasciaCost * WHOLESALE_RATE_MAIN
  const netPrice = 0

  return { cost, netPrice }
}

function isInputValid(fascia: string) {
  if (!fascia) return false
  if (typeof fascia !== 'string') return false
  return true
}

function getCost(query: string, pricingSchedule: KineticsMikronwoodPricingSchedule) {
  const { fascia } = pricingSchedule
  const found = fascia.find(
    (f) => f.id.localeCompare(query, undefined, { sensitivity: 'base' }) === 0
  )

  if (typeof found === 'undefined') return undefined

  return found.cost
}

// value comes from measure pro
export function getKineticsMikronwoodFascia(spec: VenetianSpec) {
  const { fasciaColonialReturns, fasciaFlatReturns } = spec
  if (typeof fasciaColonialReturns === 'boolean' && fasciaColonialReturns) return 'Colonial'

  if (typeof fasciaFlatReturns === 'boolean' && fasciaFlatReturns) return 'Flat'

  return undefined
}
