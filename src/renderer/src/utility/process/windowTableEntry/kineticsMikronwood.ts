import { capitalise } from '@/utility/general/capitalise'
import {
  getKineticsMikronwoodButtingString,
  getKineticsMikronwoodControl,
  getKineticsMikronwoodCostAsync,
  getKineticsMikronwoodFascia,
  getKineticsMikronwoodHoldDownBracket
} from '@/utility/process/tableEntry/kineticsMikronwood'
import { getBlindCountDisplay } from '@/utility/process/windowDisplay/getBlindCountDisplay'
import { windowTableEntryThrowError } from '@/utility/process/windowTableEntry/getWindowTableEntryList'
import { Blind } from '@shared/types/blind/blind.types'
import { Cover, ProcessFile } from '@shared/types/process/Process.types'
import { ProcessSheetFactoryDiscount } from '@shared/types/process/SubmitSheet.types'
import { WindowMeasurement, ProjectFile } from '@shared/types/Project.types'
import { Spec } from '@shared/types/spec/Spec.types'
import { isVenetianSpec } from '@shared/types/spec/venetian.types'
import {
  isKineticsMikronwoodTableEntry,
  KineticsMikronwoodTableEntry
} from '@shared/types/tableEntry/kineticsMikronwood.types'
import { Fit } from '@shared/types/WindowDisplay.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'

export async function getKineticsMikronwoodWindowTableEntryListAsync(
  blindType: Blind,
  index: number,
  roomName: string,
  spec: Spec,
  cover: Cover,
  window: WindowMeasurement,
  roomId: string,
  windowId: string,
  _file: ProcessFile
) {
  if (!isVenetianSpec(spec)) throw windowTableEntryThrowError(blindType, 'Incorrect spec type')
  const { name: windowName, width, height, controlSide, fitting } = cover

  const location = `${roomName} - ${windowName}`

  const fit = capitalise(fitting) as Fit

  const fabric = spec.fabric
  if (fabric == null) throw new Error('fabric information is missing')

  const colour = fabric.name
  const control = getKineticsMikronwoodControl(spec)

  const fascia = getKineticsMikronwoodFascia(spec) ?? ''
  const holdDownBracket = getKineticsMikronwoodHoldDownBracket(spec) ?? ''

  const blindCount = fit === 'inside' ? window.blindCount : window.outsideBlindCount
  const blindCountString = getBlindCountDisplay(blindCount)
  if (typeof blindCountString === 'undefined')
    throw windowTableEntryThrowError(blindType, 'Incorrect blind count')

  const leftButtingString = getKineticsMikronwoodButtingString(blindCountString, index, 'LHS')

  const leftBlindCost = await getKineticsMikronwoodCostAsync(
    blindType,
    width,
    height,
    control,
    fascia,
    holdDownBracket,
    'none'
  )

  if (typeof leftBlindCost === 'undefined')
    throw new Error(`${blindType} left blind cost is undefined`)

  const leftTableEntry: KineticsMikronwoodTableEntry = {
    index,
    location,
    width,
    height,
    fit,
    colour,
    control,
    'control side': controlSide,
    'tilt side': controlSide,
    fascia: fascia,
    'hold down bracket': holdDownBracket,
    butting: leftButtingString,
    remote: 0,
    channel: 0,
    price: leftBlindCost.cost.toFixed(2),
    'net price': leftBlindCost.netPrice.toFixed(2)
  }

  const leftWindowTableEntry: WindowTableEntry = {
    blindType,
    roomId,
    windowId,
    tableEntry: leftTableEntry
  }

  return [leftWindowTableEntry]
}

export async function getKineticsMikronwoodWindowTableEntryNetPrice(
  windowTableEntryList: WindowTableEntry[],
  factoryDiscount: ProcessSheetFactoryDiscount,
  file: ProjectFile | ProcessFile
) {
  const promiseList = windowTableEntryList.map(async (w) => {
    const { windowId, roomId, tableEntry, blindType } = w
    if (!isKineticsMikronwoodTableEntry(tableEntry))
      throw new Error(`${roomId}:${windowId} incorrect spec type`)

    const { width, height, colour, control, fascia } = tableEntry
    const holdDownBracket = tableEntry['hold down bracket']

    const cost = await getKineticsMikronwoodCostAsync(
      blindType,
      width,
      height,
      control,
      fascia,
      holdDownBracket,
      factoryDiscount
    )

    if (typeof cost === 'undefined') throw new Error(`${roomId}:${windowId} failed to get cost`)

    const entry: WindowTableEntry = {
      ...w,
      tableEntry: {
        ...w.tableEntry,
        'net price': cost.netPrice.toFixed(2)
      }
    }
    return entry
  })

  const result = await Promise.all(promiseList)

  return result
}
