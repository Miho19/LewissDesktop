import { getKineticsRollerCostAsync } from '@/utility/process/tableEntry/kineticsRoller'
import { getSpecFromFile } from '@/utility/process/windowDisplay/getSpecFromFile'
import { isKineticsRollerTableEntry } from '@shared/types/tableEntry/kineticsRoller.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'

// const spec = getSpecFromFile(roomId, fit as Fit, file)
//     if (!isKineticsRollerSpec(spec)) throw new Error(`Spec is not Kinetics Roller`)
//     const fabric = spec.fabric
//     if (fabric == null) throw new Error(`${roomId}:${windowId} fabric is missing`)

// use the file to get the spec again ---
export async function updateKineticsRollerCellPriceAsync(windowTableEntry: WindowTableEntry) {
  const { blindType, tableEntry } = windowTableEntry

  const fabricMultiplier = 1

  if (!isKineticsRollerTableEntry(tableEntry)) return windowTableEntry

  const { width, height, control, pelmet, bracket, butting } = tableEntry
  const bottomRail = tableEntry['bottom rail']

  const priceUpdated = await getKineticsRollerCostAsync(
    blindType,
    width,
    height,
    fabricMultiplier,
    control,
    bottomRail,
    pelmet,
    bracket,
    butting,
    'none'
  )

  if (typeof priceUpdated === 'undefined') {
    console.error(`failed to update price for ${windowTableEntry.tableEntry}`)
    return windowTableEntry
  }

  windowTableEntry.tableEntry.price = priceUpdated.cost.toFixed(2)

  return windowTableEntry
}
