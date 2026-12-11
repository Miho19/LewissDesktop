import { WHOLESALE_RATE_MOTOR } from '@/utility/process/tableEntry'
import { isKineticsCellularPricingSchedule } from '@shared/types/pricing/kineticsCellular.types'
import { PricingSchedule } from '@shared/types/pricing/pricingSchedule.types'
import { ProcessSheetFactoryDiscount } from '@shared/types/process/SubmitSheet.types'

export const KineticsCellularControlOption = ['cord', 'lithium-ion'] as const

export function getKineticsCellularControlCost(
  control: string,
  factoryDiscount: ProcessSheetFactoryDiscount,
  pricingSchedule: PricingSchedule
) {
  if (!isKineticsCellularPricingSchedule(pricingSchedule)) return undefined

  if (!isControlValid(control)) return undefined
  if (isControlCord(control)) return { cost: 0, netPrice: 0 }
  if (!isControlMotorised(control)) return undefined

  const motorCost = pricingSchedule.control['Lithium-ion'].cost * WHOLESALE_RATE_MOTOR
  const netPrice = 0

  return { cost: motorCost, netPrice: 0 }
}

function isControlValid(control: string) {
  if (!control) return false
  if (control.trim().length === 0) return false
  return true
}

function isControlCord(control: string) {
  const controlAdjusted = control.trim().toLowerCase()
  return controlAdjusted.localeCompare('cord', undefined, { sensitivity: 'base' }) === 0
}

function isControlMotorised(control: string) {
  const controlAdjusted = control.trim().toLowerCase()
  return controlAdjusted.localeCompare('lithium-ion', undefined, { sensitivity: 'base' }) === 0
}
