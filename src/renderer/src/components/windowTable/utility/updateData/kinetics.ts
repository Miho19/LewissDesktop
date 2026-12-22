import { windowTableEntryDefaultUpdate } from '@/components/windowTable/utility/updateData/updateWindowTableEntryData'
import { kineticsDestructureControlString } from '@/utility/process/tableEntry/shared/kinetics'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'

const kineticsControlSplitName = ['controlType', 'controlColour', 'controlLength'] as const

type KineticsRollerControlSplit = (typeof kineticsControlSplitName)[number]
export function kineticsUpdateWindowTableEntry(
  prevData: WindowTableEntry,
  columnId: string,
  value: unknown
) {
  if (!(kineticsControlSplitName as readonly string[]).includes(columnId))
    return windowTableEntryDefaultUpdate(prevData, columnId, value)

  const tableEntry = prevData.tableEntry
  if (!('control' in tableEntry)) throw new Error(`control field is missing from table entry`)

  const controlObject = kineticsDestructureControlString(tableEntry.control)

  const controlObjectMapped: Record<KineticsRollerControlSplit, string> = {
    controlType: controlObject.type,
    controlColour: controlObject.colour,
    controlLength: controlObject.length
  }

  const controlObjectMappedUpdated = {
    ...controlObjectMapped,
    [columnId]: value
  }

  const mapToArray = Object.values(controlObjectMappedUpdated).map((s) => s)
  const controlUpdatedString = mapToArray.join(' / ')

  columnId = 'control'
  value = controlUpdatedString

  return windowTableEntryDefaultUpdate(prevData, columnId, value)
}
