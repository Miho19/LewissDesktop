import {
  SantaFeShutterPricingSchedule,
  isSantaFeShutterPricingSchedule
} from '@shared/types/pricing/santaFeShutter.types'

export function getSantaFeAccessoryCost(
  accessoryId: string,
  pricingSchedule: SantaFeShutterPricingSchedule
) {
  if (!isSantaFeShutterPricingSchedule(pricingSchedule)) return undefined
  if (typeof accessoryId !== 'string') return undefined
  const trimmedInput = accessoryId.trim()
  if (trimmedInput.length === 0) return undefined

  const { accessories } = pricingSchedule
  const found = accessories.find(
    (a) => a.id.localeCompare(trimmedInput, undefined, { sensitivity: 'base' }) === 0
  )

  return found
}
