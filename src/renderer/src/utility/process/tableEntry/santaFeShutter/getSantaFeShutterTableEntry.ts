import { Blind } from '@shared/types/blind/blind.types'
import { Room, WindowMeasurement, ProjectFile } from '@shared/types/Project.types'
import { SantaFeShutterTableEntry } from '@shared/types/tableEntry/santaFeShutter.types'
import { TableEntry } from '@shared/types/tableEntry/TableEntry.types'
import { Fit, WindowDisplay } from '@shared/types/WindowDisplay.types'
import { isSantaFeShutterSpec, SantaFeShutterSpec } from '@shared/types/spec/santaFe.types'
import { capitalise } from '@renderer/utility/general/capitalise'
import { getSantaFeShutterCostAsync } from '@renderer/utility/process/tableEntry/santaFeShutter/getSantaFeShutterCost'

export async function getSantaFeShutterTableEntryAsync(
  blindType: Blind,
  index: number,
  windowDisplay: WindowDisplay,
  room: Room,
  windowMeasurement: WindowMeasurement,
  _entries: TableEntry[],
  _file: ProjectFile
): Promise<SantaFeShutterTableEntry[]> {
  const location = `${room.name} - ${windowMeasurement.name}`

  const { width, height, fit, spec } = windowDisplay

  if (!isSantaFeShutterSpec(spec)) return []

  const fitCapitalised = capitalise(fit) as Fit

  const { fabric } = spec
  if (typeof fabric === 'undefined') return []

  const colour = fabric.name

  const control = getSantaFeShutterControl(spec)

  const controlSide =
    fit === 'inside' ? windowMeasurement.controlSide : windowMeasurement.outsideControlSide

  const track = getSantaFeShutterTrack(spec) ?? ' '

  const shutterPole = spec.shuttlePole ? 'Yes' : ' '
  const flushBolt = spec.flushBolts ? 'Yes' : ' '

  const leftBlindCost = await getSantaFeShutterCostAsync(
    blindType,
    width[0],
    height,
    control,
    track,
    spec.shuttlePole,
    spec.flushBolts
  )
  if (typeof leftBlindCost === 'undefined') throw new Error(`${blindType} returned undefined cost`)

  const leftEntry: SantaFeShutterTableEntry = {
    index,
    location,
    width: width[0],
    height: height,
    fit: fitCapitalised,
    colour,
    control,
    'control side': controlSide,
    track,
    'shutter pole': shutterPole,
    'flush bolt': flushBolt,
    price: leftBlindCost.toFixed(2),
    'net price': leftBlindCost.toFixed(2)
  }

  return [leftEntry]
}

export function getSantaFeShutterControl(spec: SantaFeShutterSpec) {
  return spec.lithiumSmartMotor ? 'Lithium Smart Motor' : ' '
}

export function getSantaFeShutterTrack(spec: SantaFeShutterSpec) {
  return spec.track
}
