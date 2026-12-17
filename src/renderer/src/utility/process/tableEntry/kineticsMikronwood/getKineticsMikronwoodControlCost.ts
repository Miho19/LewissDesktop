import { WHOLESALE_RATE_MOTOR } from '@/utility/process/tableEntry'
import {
  isKineticsMikronwoodPricingSchedule,
  KineticsMikronwoodPricingSchedule
} from '@shared/types/pricing/kineticsMikronwood.types'
import { PricingSchedule } from '@shared/types/pricing/pricingSchedule.types'
import { ProcessSheetFactoryDiscount } from '@shared/types/process/SubmitSheet.types'
import { VenetianSpec } from '@shared/types/spec/venetian.types'

export const kineticsMikronwoodControlOption = ['Cord', 'Lithium-ion'] as const

export function getKineticsMikronwoodControlCost(
  control: string,
  factoryDiscount: ProcessSheetFactoryDiscount,
  pricingSchedule: PricingSchedule
) {
  if (!isKineticsMikronwoodPricingSchedule(pricingSchedule))
    throw new Error('Kinetics Mikronwood Pricing Schedule required for control cost')
  if (!isInputValid(control)) throw new Error(`control: ${control} is not valid input`)

  if (control.trim().length === 0) return { cost: 0, netPrice: 0 }

  if (isCord(control)) return { cost: 0, netPrice: 0 }

  if (!isMotorised(control)) throw new Error(`${control} is neither cord or motorised`)

  const motorisationCost = getMotorisationCost(pricingSchedule)
  if (typeof motorisationCost === 'undefined')
    throw new Error(`failed to retrieve motorisatio cost`)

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

export function getKineticsMikronwoodControl(spec: VenetianSpec) {
  const { motorisation } = spec
  if (motorisation == null) return 'Cord'

  return 'Lithium-ion'
}
