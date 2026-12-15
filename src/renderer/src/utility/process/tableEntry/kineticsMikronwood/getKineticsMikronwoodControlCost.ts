import { WHOLESALE_RATE_MOTOR } from '@/utility/process/tableEntry'
import {
  isKineticsMikronwoodPricingSchedule,
  KineticsMikronwoodPricingSchedule
} from '@shared/types/pricing/kineticsMikronwood.types'
import { PricingSchedule } from '@shared/types/pricing/pricingSchedule.types'
import { ProcessSheetFactoryDiscount } from '@shared/types/process/SubmitSheet.types'
import { VenetianSpec } from '@shared/types/spec/venetian.types'

export function getKineticsMikronwoodControlCost(
  control: string,
  factoryDiscount: ProcessSheetFactoryDiscount,
  pricingSchedule: PricingSchedule
) {
  if (!isKineticsMikronwoodPricingSchedule(pricingSchedule)) return undefined
  if (!isInputValid(control)) return undefined
  if (control.trim().length === 0) return { cost: 0, netPrice: 0 }

  if (isCord(control)) return { cost: 0, netPrice: 0 }

  if (!isMotorised(control)) return undefined

  const motorisationCost = getMotorisationCost(pricingSchedule)
  if (typeof motorisationCost === 'undefined') return undefined

  const cost = motorisationCost * WHOLESALE_RATE_MOTOR
  const netPrice = 0

  return { cost, netPrice }
}

function isInputValid(control: string) {
  if (!control) return false
  if (typeof control !== 'string') return false

  return true
}

function isCord(control: string) {
  return control.localeCompare('cord', undefined, { sensitivity: 'base' }) === 0
}

function isMotorised(control: string) {
  return control.localeCompare('lithium-ion', undefined, { sensitivity: 'base' }) === 0
}

function getMotorisationCost(pricingSchedule: KineticsMikronwoodPricingSchedule) {
  const { control } = pricingSchedule
  const found = control.find((c) => c.id === 'lithium')
  if (typeof found === 'undefined') return undefined
  return found.cost
}

// this function is dealing with values from measure pro
export function getKineticsMikronwoodControl(spec: VenetianSpec) {
  const { motorisation } = spec
  if (motorisation == null) return 'Cord'

  if (motorisation.localeCompare('lithium', undefined, { sensitivity: 'base' }) === 0)
    return 'Lithium-ion'

  return undefined
}
