import { getKineticsRollerCostAsync } from '@/utility/process/tableEntry/kineticsRoller'
import { getSpecFromFile } from '@/utility/process/windowDisplay/getSpecFromFile'
import { ProcessFile } from '@shared/types/process/Process.types'
import { ProjectFile } from '@shared/types/Project.types'
import { isKineticsRollerSpec } from '@shared/types/spec/kineticsRoller.types'
import { isKineticsRollerTableEntry } from '@shared/types/tableEntry/kineticsRoller.types'
import { Fit } from '@shared/types/WindowDisplay.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'

//
//
//
//

// use the file to get the spec again ---
export async function updateKineticsRollerCellPriceAsync(
  windowTableEntry: WindowTableEntry,
  file: ProjectFile | ProcessFile
) {
  const { blindType, tableEntry, roomId } = windowTableEntry
  const fit = tableEntry.fit

  const spec = getSpecFromFile(roomId, fit as Fit, file)
  if (!isKineticsRollerSpec(spec)) throw new Error(`Spec is not Kinetics Roller`)
  const fabric = spec.fabric
  if (fabric == null) throw new Error(`Fabric is missing`)

  const fabricMultiplier = fabric.multiplier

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
