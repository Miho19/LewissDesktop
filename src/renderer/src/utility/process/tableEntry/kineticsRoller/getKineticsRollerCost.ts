import { Blind } from '@shared/types/blind/blind.types'
import { isKineticsRollerPricingSchedule } from '@shared/types/pricing/kineticsRoller.types'
import { retrievePricingScheduleAsync } from '@renderer/utility/process/pricingSchedule/retrievePricingSchedule'
import { getKineticsRollerDimensionCost } from '@renderer/utility/process/tableEntry/kineticsRoller/getKineticsRollerDimensionCost'
import { getKineticsRollerControlCost } from '@renderer/utility/process/tableEntry/kineticsRoller/getKineticsRollerControlCost'
import { getKineticsRollerBottomRailCost } from '@renderer/utility/process/tableEntry/kineticsRoller/getKineticsRollerBottomRailCost'
import { getKineticsRollerPelmetCost } from '@renderer/utility/process/tableEntry/kineticsRoller/getKineticsRollerPelmetCost'
import { getKineticsRollerBracketCost } from '@/utility/process/tableEntry/kineticsRoller/getKineticsBracketCost'
import { ProcessSheetFactoryDiscount } from '@shared/types/process/SubmitSheet.types'
import { TableEntryCost } from '@shared/types/tableEntry/TableEntry.types'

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

    const costObjectArray: TableEntryCost[] = []

    const dimensionCost = getKineticsRollerDimensionCost(
      width,
      height,
      fabricMultiplier,
      factoryDiscount,
      pricingSchedule
    )
    if (typeof dimensionCost === 'undefined') throw new Error('dimension cost failure')
    costObjectArray.push(dimensionCost)

    const controlCost = getKineticsRollerControlCost(control, factoryDiscount, pricingSchedule)
    if (typeof controlCost === 'undefined') throw new Error('control cost failure')

    costObjectArray.push(controlCost)

    const bottomRailCost = getKineticsRollerBottomRailCost(
      width,
      bottomRail,
      factoryDiscount,
      pricingSchedule
    )
    if (typeof bottomRailCost === 'undefined') throw new Error('bottom rail cost failure')
    costObjectArray.push(bottomRailCost)

    const pelmetCost = getKineticsRollerPelmetCost(width, pelmet, factoryDiscount, pricingSchedule)
    if (typeof pelmetCost === 'undefined') throw new Error('pelemt cost failure')

    costObjectArray.push(pelmetCost)

    const bracketCost = getKineticsRollerBracketCost(
      bracket,
      butting,
      factoryDiscount,
      pricingSchedule
    )
    if (typeof bracketCost === 'undefined') throw new Error('bracket cost failure')
    costObjectArray.push(bracketCost)

    const cost = costObjectArray.reduce((acc, curr) => acc + curr.cost, 0)
    const netPrice = costObjectArray.reduce((acc, curr) => acc + curr.netPrice, 0)

    const result: TableEntryCost = {
      cost,
      netPrice
    }

    return result
  } catch (error) {
    console.error(error)
    return undefined
  }
}
