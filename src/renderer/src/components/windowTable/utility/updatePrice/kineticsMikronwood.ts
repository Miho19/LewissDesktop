import { getKineticsMikronwoodCostAsync } from '@/utility/process/tableEntry/kineticsMikronwood/getKineticsMikronwoodCost'
import { ProcessFile } from '@shared/types/process/Process.types'
import { ProjectFile } from '@shared/types/Project.types'
import { isKineticsMikronwoodTableEntry } from '@shared/types/tableEntry/kineticsMikronwood.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'

export async function updateKineticsMikronwoodCellPriceAsync(
  windowTableEntry: WindowTableEntry,
  _file: ProjectFile | ProcessFile
) {
  const { blindType, tableEntry } = windowTableEntry

  if (!isKineticsMikronwoodTableEntry(tableEntry)) return windowTableEntry

  const { width, height, control, fascia, butting } = tableEntry
  const holdDownBracket = tableEntry['hold down bracket']

  const updatedPrice = await getKineticsMikronwoodCostAsync(
    blindType,
    width,
    height,
    control,
    fascia,
    holdDownBracket,
    butting,
    'none'
  )

  if (typeof updatedPrice === 'undefined') {
    console.error(`failed to update price for ${windowTableEntry}`)
    windowTableEntry.tableEntry.price = 'Error'
    return windowTableEntry
  }

  windowTableEntry.tableEntry.price = updatedPrice.cost.toFixed(2)

  return windowTableEntry
}
