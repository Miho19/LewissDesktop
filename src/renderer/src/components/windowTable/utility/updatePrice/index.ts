import { updateKineticsCellularCellPriceAsync } from '@/components/windowTable/utility/updatePrice/kineticsCellular'
import { updateKineticsRollerCellPriceAsync } from '@/components/windowTable/utility/updatePrice/kineticsRoller'
import { Blind } from '@shared/types/blind/blind.types'
import { ProcessFile } from '@shared/types/process/Process.types'
import { ProjectFile } from '@shared/types/Project.types'
import { UpdateWindowTablePriceFn, WindowTableEntry } from '@shared/types/WindowTableEntry.types'

export * from './kineticsRoller'
export * from './kineticsCellular'

const updateFnMap: Record<Blind, UpdateWindowTablePriceFn> = {
  'Kinetics Sunscreen Roller Blind': updateKineticsRollerCellPriceAsync,
  'Kinetics Blockout Roller Blind': updateKineticsRollerCellPriceAsync,
  'Kinetics Light Filtering Roller Blind': updateKineticsRollerCellPriceAsync,
  'Kinetics 10mm Cellular Blind': updateKineticsCellularCellPriceAsync,
  'Kinetics 20mm Cellular Blind': updateKineticsCellularCellPriceAsync,
  "Lewis's 25mm Aluminium Venetian": function (
    _windowTableEntry: WindowTableEntry,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 50mm Aluminium Venetian": function (
    _windowTableEntry: WindowTableEntry,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 50mm Fauxwood Venetian": function (
    _windowTableEntry: WindowTableEntry,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 63mm Fauxwood Venetian": function (
    _windowTableEntry: WindowTableEntry,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 50mm Phoenixwood Venetian": function (
    _windowTableEntry: WindowTableEntry,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 63mm Phoenixwood Venetian": function (
    _windowTableEntry: WindowTableEntry,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry> {
    throw new Error('Function not implemented.')
  },
  'Kinetics Mikronwood 50mm Venetian': function (
    _windowTableEntry: WindowTableEntry,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry> {
    throw new Error('Function not implemented.')
  },
  'Santa Fe Woodlore Shutter': function (
    _windowTableEntry: WindowTableEntry,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry> {
    throw new Error('Function not implemented.')
  },
  'Santa Fe Woodlore Plus Shutter': function (
    _windowTableEntry: WindowTableEntry,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry> {
    throw new Error('Function not implemented.')
  },
  'Santa Fe Waterproof Woodlore Plus Shutter': function (
    _windowTableEntry: WindowTableEntry,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry> {
    throw new Error('Function not implemented.')
  },
  'Santa Fe Normandy Shutter': function (
    _windowTableEntry: WindowTableEntry,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry> {
    throw new Error('Function not implemented.')
  },
  'Roman Blind': function (
    _windowTableEntry: WindowTableEntry,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry> {
    throw new Error('Function not implemented.')
  },
  'Separate Lining': function (
    _windowTableEntry: WindowTableEntry,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry> {
    throw new Error('Function not implemented.')
  },
  'Unlined Curtain': function (
    _windowTableEntry: WindowTableEntry,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry> {
    throw new Error('Function not implemented.')
  },
  'Lined Curtain': function (
    _windowTableEntry: WindowTableEntry,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry> {
    throw new Error('Function not implemented.')
  },
  'Sheer Curtain': function (
    _windowTableEntry: WindowTableEntry,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry> {
    throw new Error('Function not implemented.')
  },
  'Interlined Curtain': function (
    _windowTableEntry: WindowTableEntry,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry> {
    throw new Error('Function not implemented.')
  }
}

export async function updateWindowTableEntryCost(
  windowTableEntry: WindowTableEntry,
  file: ProjectFile | ProcessFile
) {
  const { blindType } = windowTableEntry
  const updateFn = updateFnMap[blindType]
  if (typeof updateFn === 'undefined') {
    console.error(`update function not implemented ${blindType}`)
    return windowTableEntry
  }

  return await updateFn(windowTableEntry, file)
}
