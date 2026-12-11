import { Blind } from '@shared/types/blind/blind.types'
import { isKineticsRollerPricingSchedule } from '@shared/types/pricing/kineticsRoller.types'
import { retrievePricingScheduleAsync } from '@renderer/utility/process/pricingSchedule/retrievePricingSchedule'
import { getKineticsRollerDimensionCost } from '@renderer/utility/process/tableEntry/kineticsRoller/getKineticsRollerDimensionCost'
import { getKineticsRollerControlCost } from '@renderer/utility/process/tableEntry/kineticsRoller/getKineticsRollerControlCost'
import { getKineticsRollerBottomRailCost } from '@renderer/utility/process/tableEntry/kineticsRoller/getKineticsRollerBottomRailCost'
import { getKineticsRollerPelmetCost } from '@renderer/utility/process/tableEntry/kineticsRoller/getKineticsRollerPelmetCost'
import { getKineticsRollerBracketCost } from '@/utility/process/tableEntry/kineticsRoller/getKineticsBracketCost'
import { ProcessSheetFactoryDiscount } from '@shared/types/process/SubmitSheet.types'

export async function getKineticsRollerCostAsync(
  blindType: Blind,
  width: number,
  height: number,
  fabricMultiplier: number,
  control: string,
  bottomRail: string,
  pelmet: string,
  bracket: string,
  butting: string,
  factoryDiscount: ProcessSheetFactoryDiscount
) {
  try {
    const pricingSchedule = await retrievePricingScheduleAsync(blindType)
    if (typeof pricingSchedule === 'undefined') throw new Error('pricing schedule undefined')
    if (!isKineticsRollerPricingSchedule(pricingSchedule))
      throw new Error('incorrect pricing schedule')

    const dimensionCost = getKineticsRollerDimensionCost(
      width,
      height,
      fabricMultiplier,
      factoryDiscount,
      pricingSchedule
    )
    if (typeof dimensionCost === 'undefined') throw new Error('dimension cost failure')

    const controlCost = getKineticsRollerControlCost(control, pricingSchedule)

    if (typeof controlCost === 'undefined') throw new Error('control cost failure')

    const bottomRailCost = getKineticsRollerBottomRailCost(width, bottomRail, pricingSchedule)
    if (typeof bottomRailCost === 'undefined') throw new Error('bottom rail cost failure')

    const pelmetCost = getKineticsRollerPelmetCost(width, pelmet, pricingSchedule)
    if (typeof pelmetCost === 'undefined') throw new Error('pelemt cost failure')

    const bracketCost = getKineticsRollerBracketCost(bracket, butting, pricingSchedule)
    if (typeof bracketCost === 'undefined') throw new Error('bracket cost failure')

    const price = dimensionCost.cost + controlCost + bottomRailCost + pelmetCost + bracketCost
    const netPrice = 0

    return { price: price, netPrice: netPrice }
  } catch (error) {
    console.error(error)
    return undefined
  }
}
