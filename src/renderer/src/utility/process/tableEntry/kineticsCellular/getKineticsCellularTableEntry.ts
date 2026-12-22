import { capitalise } from '@renderer/utility/general/capitalise'
import { Blind } from '@shared/types/blind/blind.types'
import { ProjectFile, Room, WindowMeasurement } from '@shared/types/Project.types'
import {
  isKineticsCellularSpec,
  KineticsCellularOpacityOption,
  KineticsCellularSpec
} from '@shared/types/spec/kineticsCellular.types'
import { KineticsCellularTableEntry } from '@shared/types/tableEntry/kineticsCellular.types'
import { TableEntry } from '@shared/types/tableEntry/TableEntry.types'
import { BlindCount, Fit, WindowDisplay } from '@shared/types/WindowDisplay.types'
import { getRemoteAndChannel } from '../shared/kinetics'
import { getKineticsCellularCost } from './getKineticsCellularCost'
import { getKineticsCellularControl } from '@/utility/process/tableEntry/kineticsCellular/getKineticsCellularControlCost'
import { Spec } from '@shared/types/spec/Spec.types'

export async function getKineticsCellularTableEntryAsync(
  blindType: Blind,
  index: number,
  windowDisplay: WindowDisplay,
  _room: Room,
  windowMeasurement: WindowMeasurement,
  entries: TableEntry[],
  _file: ProjectFile
): Promise<KineticsCellularTableEntry[]> {
  const { roomName, windowName, width, height, fit, spec, blindCount } = windowDisplay

  if (!isKineticsCellularSpec(spec)) throw new Error(`${blindType} incorrect spec type`)

  const location = `${roomName} - ${windowName}`

  const fitCapitalised = capitalise(fit) as Fit

  const comb = getKineticsCellularCombSize(blindType)

  const { fabric } = spec
  if (fabric == null) throw new Error(`${blindType} fabric information missing`)

  const fabricName = fabric.name

  const control = getKineticsCellularControl(spec, windowMeasurement)

  const controlSide =
    (fit === 'inside' ? windowMeasurement.controlSide : windowMeasurement.outsideControlSide) ??
    'left'

  const sideChannelColour = getKineticsCellularSideChannelColour(spec)

  const leftBlindButting = getKineticsCellularButtingString(windowDisplay.blindCount, index, 'LHS')

  const { remote, channel } = getRemoteAndChannel(location, control, entries)

  const headrailColour = spec.bracketColour

  const leftBlindCost = await getKineticsCellularCost(
    blindType,
    width[0],
    height,
    fabricName,
    control,
    headrailColour,
    sideChannelColour,
    'none'
  )

  if (typeof leftBlindCost === 'undefined')
    throw new Error(`${blindType} left blind cost is undefined`)

  const leftEntry: KineticsCellularTableEntry = {
    index,
    location,
    width: width[0],
    height: height,
    fit: fitCapitalised,
    comb,
    fabric: fabricName,
    control,
    'control side': controlSide,
    'headrail colour': headrailColour,
    'side channel': sideChannelColour,
    butting: leftBlindButting,
    remote: remote,
    channel: channel,
    price: leftBlindCost.cost.toFixed(2),
    'net price': leftBlindCost.netPrice.toFixed(2)
  }

  if (blindCount !== 'butting') return [leftEntry]

  const rightBlindCost = await getKineticsCellularCost(
    blindType,
    width[1],
    height,
    fabricName,
    control,
    headrailColour,
    sideChannelColour,
    'none'
  )

  if (typeof rightBlindCost === 'undefined')
    throw new Error(`${blindType} right blind cost is undefined`)

  const rightBlindButting = getKineticsCellularButtingString(blindCount, index, 'RHS')
  const rightBlindChannel = leftEntry.channel > 0 ? leftEntry.channel + 1 : 0

  const rightEntry: KineticsCellularTableEntry = {
    ...leftEntry,
    index: index + 1,
    width: width[1],
    butting: rightBlindButting,
    channel: rightBlindChannel,
    price: rightBlindCost.cost.toFixed(2),
    'net price': rightBlindCost.netPrice.toFixed(2)
  }

  return [leftEntry, rightEntry]
}

export function getKineticsCellularCombSize(blindType: Blind) {
  switch (blindType) {
    case 'Kinetics 10mm Cellular Blind':
      return '10mm'
    case 'Kinetics 20mm Cellular Blind':
      return '20mm'
    default:
      return 'Invalid'
  }
}

export function getKineticsCellularSideChannelColour(spec: KineticsCellularSpec) {
  const { sideChannels } = spec
  if (!sideChannels) return 'None'

  return spec.customColour ? 'Custom' : 'White'
}

export function getFabricOpacity(fabricName: string) {
  if (!fabricName) return undefined
  const fabricStringArray = fabricName.split(' ')

  const opacityFound = fabricStringArray.find((word) =>
    (KineticsCellularOpacityOption as readonly string[]).includes(word.toLocaleLowerCase())
  )

  if (typeof opacityFound === 'undefined') return undefined

  return capitalise(opacityFound)
}

export function getKineticsCellularButtingString(
  blindCountString: BlindCount,
  index: number,
  side: 'LHS' | 'RHS'
) {
  if (blindCountString !== 'butting') return ''

  return `${side} / ${index}`
}

export async function getProjectFileKineticsCellularTableEntryAsync(
  blindType: Blind,
  index: number,
  width: number,
  height: number,
  fit: Fit,
  roomName: string,
  windowName: string,
  blindCount: BlindCount,
  blindSide: 'LHS' | 'RHS',
  window: WindowMeasurement,
  spec: Spec,
  file: ProjectFile
) {
  if (!isKineticsCellularSpec(spec)) throw new Error(`Incorrect spec format for Kinetics Cellular`)

  const location = `${roomName} - ${windowName}`
  const fitting = capitalise(fit) as Fit
  const comb = getKineticsCellularCombSize(blindType)

  const { fabric } = spec
  if (fabric == null) throw new Error(`${blindType} Spec is missing fabric information`)
  const fabricName = fabric.name
}
