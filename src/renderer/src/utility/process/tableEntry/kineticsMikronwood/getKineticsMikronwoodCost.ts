import { retrievePricingScheduleAsync } from '@/utility/process/pricingSchedule/retrievePricingSchedule'
import { getKineticsMikronwoodControlCost } from '@/utility/process/tableEntry/kineticsMikronwood/getKineticsMikronwoodControlCost'
import { getKineticsMikronwoodDimensionCost } from '@/utility/process/tableEntry/kineticsMikronwood/getKineticsMikronwoodDimensionCost'
import { getKineticsMikronwoodFasciaCost } from '@/utility/process/tableEntry/kineticsMikronwood/getKineticsMikronwoodFasciaCost'
import { getKineticsMikronwoodHoldDownBracketCost } from '@/utility/process/tableEntry/kineticsMikronwood/getKineticsMikronwoodHoldDownBracketCost'
import { getTableEntryCost } from '@/utility/process/tableEntry/shared/cost'
import { Blind } from '@shared/types/blind/blind.types'
import { isKineticsMikronwoodPricingSchedule } from '@shared/types/pricing/kineticsMikronwood.types'
import { ProcessSheetFactoryDiscount } from '@shared/types/process/SubmitSheet.types'
import { TableEntryCost } from '@shared/types/tableEntry/TableEntry.types'

// Butting blind 2.1 factor, does it apply to the entire blind
// how does this work
// calculate both blinds width / height cost ??? then 2.1 or 2.1 on one of them

export async function getKineticsMikronwoodCostAsync(
  blindType: Blind,
  width: number,
  height: number,
  control: string,
  fascia: string,
  holdDownBracket: string,
  factoryDiscount: ProcessSheetFactoryDiscount
) {
  try {
    const pricingSchedule = await retrievePricingScheduleAsync(blindType)
    if (!isKineticsMikronwoodPricingSchedule(pricingSchedule))
      throw new Error('incorrect pricing schedule')

    const costObjectArray: TableEntryCost[] = []

    const dimensionCost = getKineticsMikronwoodDimensionCost(
      width,
      height,
      factoryDiscount,
      pricingSchedule
    )
    if (typeof dimensionCost === 'undefined') throw new Error('dimension cost failure')
    costObjectArray.push(dimensionCost)

    const controlCost = getKineticsMikronwoodControlCost(control, factoryDiscount, pricingSchedule)
    if (typeof controlCost === 'undefined') throw new Error('control cost failure')

    costObjectArray.push(controlCost)

    const fasciaCost = getKineticsMikronwoodFasciaCost(fascia, factoryDiscount, pricingSchedule)
    if (typeof fasciaCost === 'undefined') throw new Error('fascia cost failure')

    costObjectArray.push(fasciaCost)

    const holdDownBracketCost = getKineticsMikronwoodHoldDownBracketCost(
      holdDownBracket,
      factoryDiscount,
      pricingSchedule
    )
    if (typeof holdDownBracketCost === 'undefined')
      throw new Error('hold down bracket cost failure')

    costObjectArray.push(holdDownBracketCost)

    return getTableEntryCost(costObjectArray)
  } catch (error) {
    console.error(error)
    return undefined
  }
}
