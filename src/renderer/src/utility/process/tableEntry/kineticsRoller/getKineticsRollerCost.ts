import { Blind } from '@shared/types/blind/blind.types'
import { isKineticsRollerPricingSchedule } from '@shared/types/pricing/kineticsRoller.types'
import { retrievePricingScheduleAsync } from '@renderer/utility/process/pricingSchedule/retrievePricingSchedule'
import { getKineticsRollerDimensionCost } from '@renderer/utility/process/tableEntry/kineticsRoller/getKineticsRollerDimensionCost'
import { getKineticsRollerControlCost } from '@renderer/utility/process/tableEntry/kineticsRoller/getKineticsRollerControlCost'
import { getKineticsRollerBottomRailCost } from '@renderer/utility/process/tableEntry/kineticsRoller/getKineticsRollerBottomRailCost'
import { getKineticsRollerPelmetCost } from '@renderer/utility/process/tableEntry/kineticsRoller/getKineticsRollerPelmetCost'
import { getKineticsRollerBracketCost } from '@/utility/process/tableEntry/kineticsRoller/getKineticsBracketCost'
import { TableEntryCost } from '@shared/types/tableEntry/TableEntry.types'
import { getTableEntryCost } from '@/utility/process/tableEntry/shared/cost'
import { FactoryDiscount } from '@shared/types/process/Discount.types'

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
  factoryDiscount: FactoryDiscount
) {
  try {
    const pricingSchedule = await retrievePricingScheduleAsync(blindType)
    if (!isKineticsRollerPricingSchedule(pricingSchedule))
      throw new Error('incorrect pricing schedule')

    const costObjectArray: TableEntryCost[] = []

    const dimensionCost = getKineticsRollerDimensionCost(
      width,
      height,
      fabricMultiplier,
      factoryDiscount,
      pricingSchedule
    )

    costObjectArray.push(dimensionCost)

    const controlCost = getKineticsRollerControlCost(control, factoryDiscount, pricingSchedule)
    costObjectArray.push(controlCost)

    const bottomRailCost = getKineticsRollerBottomRailCost(
      width,
      bottomRail,
      factoryDiscount,
      pricingSchedule
    )

    costObjectArray.push(bottomRailCost)

    const pelmetCost = getKineticsRollerPelmetCost(width, pelmet, factoryDiscount, pricingSchedule)
    costObjectArray.push(pelmetCost)

    const bracketCost = getKineticsRollerBracketCost(
      bracket,
      butting,
      factoryDiscount,
      pricingSchedule
    )

    costObjectArray.push(bracketCost)

    return getTableEntryCost(costObjectArray)
  } catch (error) {
    console.error(error)
    return undefined
  }
}
