import { getProjectFileTableEntryAsync } from '@/utility/process/tableEntry/getProjectFileTableEntry'
import { getBlindTypeFromSpec } from '@/utility/process/windowDisplay/getBlindTypeFromSpec'
import { getWindowHeight } from '@/utility/process/windowDisplay/getWindowHeight'
import { getWindowWidth } from '@/utility/process/windowDisplay/getWindowWidth'
import { getBlindCount } from '@/utility/process/windowTableEntry/getBlindCount'
import {
  isProjectFile,
  ProjectFile,
  Treatment,
  WindowMeasurement
} from '@shared/types/Project.types'
import { Spec } from '@shared/types/spec/Spec.types'
import { BlindCount, Fit } from '@shared/types/WindowDisplay.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'

export async function getProjectFileWindowTableEntryList(
  file: ProjectFile
): Promise<WindowTableEntry[]> {
  if (typeof file === 'undefined') throw new Error('Project File is undefined')
  if (!isProjectFile(file)) throw new Error('File must be a project file')

  const rooms = file.project.rooms
  if (rooms == null) throw new Error(`Project file does not contain any rooms`)
  if (rooms.length === 0) throw new Error(`Project file rooms has a zero length`)

  const output: WindowTableEntry[] = []

  for (const room of rooms) {
    const { id: roomId, name, treatment, windows } = room

    if (treatment == null) throw new Error(`room: ${name} does not have a treatment`)

    const roomOutput: WindowTableEntry[] = []

    for (const window of windows) {
      const currentIndex = getCurrentIndex(roomOutput)
      const result = await getWindowAsWindowTableEntryList(
        currentIndex,
        roomId,
        name,
        treatment,
        window,
        file
      )
      roomOutput.push(...result)
    }

    output.push(...roomOutput)
  }

  return output
}

async function getWindowAsWindowTableEntryList(
  index: number,
  roomId: string,
  roomName: string,
  treatment: Treatment,
  window: WindowMeasurement,
  file: ProjectFile
) {
  const output: WindowTableEntry[] = []

  const inside = await createWindowTableEntry(
    'inside',
    index,
    roomId,
    roomName,
    treatment,
    window,
    file
  )

  output.push(...inside)

  const outside = await createWindowTableEntry(
    'outside',
    index,
    roomId,
    roomName,
    treatment,
    window,
    file
  )

  output.push(...outside)

  const filtered = output.filter((wt) => {
    if (typeof wt === 'undefined') return false
    return true
  })

  return filtered
}

/**
 *  windowId: string
   roomId: string
   roomName: string
   windowName: string
   fit: Fit
   blindCount: BlindCount
   width: number[]
   height: number
   spec: Spec
 * blindtype
   index
   room
   windowMeasurement
 * file
 * 
 * 
 * @param fit 
 * @param index 
 * @param roomId 
 * @param roomName 
 * @param treatment 
 * @param window 
 * @returns 
 */

async function createWindowTableEntry(
  fit: Fit,
  index: number,
  roomId: string,
  roomName: string,
  treatment: Treatment,
  window: WindowMeasurement,
  file: ProjectFile
): Promise<WindowTableEntry[]> {
  const widthArray = getWindowWidth(fit, window)
  if (widthArray == null) {
    return []
  }

  const height = getWindowHeight(fit, window)
  if (height == null) {
    return []
  }

  const layer = fit === 'inside' ? treatment.insideLayer : treatment.outsideLayer

  if (layer == null) {
    return []
  }

  const spec = layer.spec
  if (spec == null) {
    throw new Error(`fit: ${fit} for ${roomName} - ${window.name} does not have a spec`)
  }

  const blindCount = getBlindCount(fit, window)
  if (blindCount === 'dual')
    return await handleDualSpec(
      fit,
      index,
      roomId,
      roomName,
      treatment,
      window,
      widthArray,
      height,
      spec,
      blindCount
    )

  const blindType = getBlindTypeFromSpec(spec)
  if (blindType == null) {
    return []
  }

  const output: WindowTableEntry[] = []

  for (const [i, width] of widthArray.entries()) {
    const blindSide = i > 0 ? 'RHS' : 'LHS'

    const tableEntry = await getProjectFileTableEntryAsync(
      blindType,
      index,
      width,
      height,
      fit,
      roomName,
      window.name,
      blindCount,
      blindSide,
      window,
      spec,
      file
    )

    const newEntry: WindowTableEntry = {
      blindType,
      roomId,
      windowId: window.id,
      tableEntry: tableEntry
    }

    output.push(newEntry)
  }

  // keep width array together so we can make butting

  return output
}

// this is a repeated function ---> cleanup later
function getCurrentIndex(windowTableEntryList: WindowTableEntry[]) {
  const currentMax = windowTableEntryList.reduce(
    (max, curr) => (curr.tableEntry.index > max ? curr.tableEntry.index : max),
    -1
  )
  if (currentMax <= 0) return 1
  return currentMax + 1
}

async function handleDualSpec(
  fit: Fit,
  index: number,
  roomId: string,
  roomName: string,
  treatment: Treatment,
  window: WindowMeasurement,
  widthArray: number[],
  height: number,
  spec: Spec,
  blindCount: BlindCount
) {
  throw new Error(`dual blind not implemented`)
  return []
}
