import {
  isProjectFile,
  ProjectFile,
  Treatment,
  WindowMeasurement
} from '@shared/types/Project.types'
import { Fit } from '@shared/types/WindowDisplay.types'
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

    const windowOutput: WindowTableEntry[] = []

    for (const window of windows) {
      const currentIndex = getCurrentIndex(windowOutput)
      const result = await getWindowTableEntry(currentIndex, roomId, name, treatment, window)
      windowOutput.push(...result)
    }

    output.push(...windowOutput)
  }

  return output
}

async function getWindowTableEntry(
  index: number,
  roomId: string,
  roomName: string,
  treatment: Treatment,
  window: WindowMeasurement
) {
  const output: WindowTableEntry[] = []

  const inside = await createWindowTableEntry('inside', index, roomId, roomName, treatment, window)

  output.push(...inside)

  const outside = await createWindowTableEntry(
    'outside',
    index,
    roomId,
    roomName,
    treatment,
    window
  )

  output.push(...outside)

  const filtered = output.filter((wt) => {
    if (typeof wt === 'undefined') return false
    return true
  })

  return filtered
}

async function createWindowTableEntry(
  fit: Fit,
  index: number,
  roomId: string,
  roomName: string,
  treatment: Treatment,
  window: WindowMeasurement
): Promise<WindowTableEntry[]> {
  const layer = fit === 'inside' ? treatment.insideLayer : treatment.outsideLayer
  if (layer == null) {
    throw new Error(`fit: ${fit} for ${roomName} - ${window.name} does not have a spec`)
  }

  /**
   * nvm this is too hard --> maybe just
   *
   *
   */

  return []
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

// blindType: Blind,
//   index: number,
//   roomName: string,
//   spec: Spec,
//   cover: Cover,
//   window: WindowMeasurement,
//   roomId: string,
//   windowId: string,
//   _file: ProcessFile

//   blindType: Blind,
//   index: number,
//   windowDisplay: WindowDisplay,
//   _room: Room,
//   windowMeasurement: WindowMeasurement,
//   entries: TableEntry[],
//   _file: ProjectFile
