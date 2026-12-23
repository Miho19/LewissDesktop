import { capitalise } from '@/utility/general/capitalise'
import { getKineticsRollerBracket } from '@/utility/process/tableEntry/kineticsRoller/getKineticsBracketCost'
import { getKineticsRollerBottomRail } from '@/utility/process/tableEntry/kineticsRoller/getKineticsRollerBottomRailCost'
import { getKineticsRollerControl } from '@/utility/process/tableEntry/kineticsRoller/getKineticsRollerControlCost'
import { getKineticsRollerCostAsync } from '@/utility/process/tableEntry/kineticsRoller/getKineticsRollerCost'
import { getKineticsRollerPelmet } from '@/utility/process/tableEntry/kineticsRoller/getKineticsRollerPelmetCost'
import { getKineticsRollerButting } from '@/utility/process/tableEntry/kineticsRoller/getKineticsRollerTableEntry'
import { getBlindCountDisplay } from '@/utility/process/windowDisplay/getBlindCountDisplay'
import { getSpecFromFile } from '@/utility/process/windowDisplay/getSpecFromFile'
import { windowTableEntryThrowError } from '@/utility/process/windowTableEntry/windowTableEntryThrowError'

import { Blind } from '@shared/types/blind/blind.types'
import { FactoryDiscount } from '@shared/types/process/Discount.types'
import { Cover, ProcessFile } from '@shared/types/process/Process.types'
import { ProjectFile, WindowMeasurement } from '@shared/types/Project.types'
import { isKineticsRollerSpec, KineticsRollerSpec } from '@shared/types/spec/kineticsRoller.types'
import { Spec } from '@shared/types/spec/Spec.types'
import {
  isKineticsRollerTableEntry,
  KineticsRollerTableEntry
} from '@shared/types/tableEntry/kineticsRoller.types'
import { Fit } from '@shared/types/WindowDisplay.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'

export async function getKineticsRollerWindowTableEntryListAsync(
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
  if (!isKineticsRollerSpec(spec))
    throw windowTableEntryThrowError(blindType, 'Incorrect spec type')

  const { name: windowName, width, height, controlSide, fitting } = cover

  const location = `${roomName} - ${windowName}`

  const fit = capitalise(fitting) as Fit

  const roll = getRollDirection(window, spec)

  const fabric = spec.fabric
  if (fabric == null) throw windowTableEntryThrowError(blindType, 'Fabric missing')
  const { name: fabricName, multiplier: fabricMultiplier } = fabric

  const control = getKineticsRollerControl(spec, window)

  const bottomRail = getKineticsRollerBottomRail(spec)
  const bracket = getKineticsRollerBracket(spec)
  const pelmet = getKineticsRollerPelmet(spec)

  const blindCount = fit === 'inside' ? window.blindCount : window.outsideBlindCount
  const blindCountString = getBlindCountDisplay(blindCount)
  if (typeof blindCountString === 'undefined')
    throw windowTableEntryThrowError(blindType, 'Incorrect blind count')

  const leftBlindButting = getKineticsRollerButting(blindCountString, 'LHS', index)

  const leftBlindCost = await getKineticsRollerCostAsync(
    blindType,
    width,
    height,
    fabricMultiplier,
    control,
    bottomRail,
    pelmet,
    bracket,
    leftBlindButting,
    'none'
  )

  if (typeof leftBlindCost === 'undefined') throw new Error(`failed to get cost of blind`)

  const leftEntry: KineticsRollerTableEntry = {
    index,
    location,
    width: width,
    height: height,
    fit: fit,
    roll,
    fabric: fabricName,
    control,
    'control side': controlSide,
    'bottom rail': bottomRail,
    bracket,
    pelmet,
    butting: leftBlindButting,
    remote: 0,
    channel: 0,
    price: leftBlindCost.cost.toFixed(2),
    'net price': leftBlindCost.netPrice.toFixed(2)
  }

  const leftWindowTableEntry: WindowTableEntry = {
    blindType,
    roomId,
    windowId,
    tableEntry: leftEntry
  }

  return [leftWindowTableEntry]
}

function getRollDirection(window: WindowMeasurement, spec: KineticsRollerSpec) {
  const { rollerRoll, rollerRollRequired } = window
  const { rollDirection } = spec

  if (rollerRollRequired) return adjustRollString(rollerRollRequired)
  if (rollerRoll) return adjustRollString(rollerRoll)
  return adjustRollString(rollDirection)
}

function adjustRollString(roll: string) {
  return roll.replace(/roll/gi, '').trim()
}

export async function getKineticsRollerWindowTableEntryNetPrice(
  windowTableEntryList: WindowTableEntry[],
  factoryDiscount: FactoryDiscount,
  file: ProjectFile | ProcessFile
) {
  const promiseList = windowTableEntryList.map(async (w) => {
    const { windowId, roomId, tableEntry, blindType } = w
    if (!isKineticsRollerTableEntry(tableEntry))
      throw new Error(`${roomId}:${windowId} incorrect spec type`)

    const { fit, width, height, control, pelmet, bracket, butting } = tableEntry
    const bottomRail = tableEntry['bottom rail']

    const spec = getSpecFromFile(roomId, fit as Fit, file)
    if (!isKineticsRollerSpec(spec)) throw new Error(`Spec is not Kinetics Roller`)
    const fabric = spec.fabric
    if (fabric == null) throw new Error(`${roomId}:${windowId} fabric is missing`)

    const cost = await getKineticsRollerCostAsync(
      blindType,
      width,
      height,
      fabric.multiplier,
      control,
      bottomRail,
      pelmet,
      bracket,
      butting,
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
