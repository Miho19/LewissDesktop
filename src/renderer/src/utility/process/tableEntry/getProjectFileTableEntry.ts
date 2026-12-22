import { getProjectFileKineticsCellularTableEntryAsync } from '@/utility/process/tableEntry/kineticsCellular'
import { Blind } from '@shared/types/blind/blind.types'
import { ProjectFile, WindowMeasurement } from '@shared/types/Project.types'
import { Spec } from '@shared/types/spec/Spec.types'
import {
  CreateTableEntryFnProjectFile,
  TableEntry
} from '@shared/types/tableEntry/TableEntry.types'
import { BlindCount, Fit } from '@shared/types/WindowDisplay.types'

export async function getProjectFileTableEntryAsync(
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
  const createFn = fnMap[blindType]
  if (createFn == null)
    throw new Error(`Function is not implemented for creating table entry from Project File`)

  return await createFn(
    blindType,
    index,
    width,
    height,
    fit,
    roomName,
    windowName,
    blindCount,
    blindSide,
    window,
    spec,
    file
  )
}

const fnMap: Record<Blind, CreateTableEntryFnProjectFile> = {
  'Kinetics 10mm Cellular Blind': getProjectFileKineticsCellularTableEntryAsync,
  'Kinetics 20mm Cellular Blind': getProjectFileKineticsCellularTableEntryAsync,
  'Kinetics Sunscreen Roller Blind': function (
    _blindType: Blind,
    _index: number,
    _width: number,
    _height: number,
    _fit: Fit,
    _roomName: string,
    _windowName: string,
    _blindCount: BlindCount,
    _blindSide: 'LHS' | 'RHS',
    _window: WindowMeasurement,
    _spec: Spec,
    _file: ProjectFile
  ): Promise<TableEntry> {
    throw new Error('Function not implemented.')
  },
  'Kinetics Blockout Roller Blind': function (
    _blindType: Blind,
    _index: number,
    _width: number,
    _height: number,
    _fit: Fit,
    _roomName: string,
    _windowName: string,
    _blindCount: BlindCount,
    _blindSide: 'LHS' | 'RHS',
    _window: WindowMeasurement,
    _spec: Spec,
    _file: ProjectFile
  ): Promise<TableEntry> {
    throw new Error('Function not implemented.')
  },
  'Kinetics Light Filtering Roller Blind': function (
    _blindType: Blind,
    _index: number,
    _width: number,
    _height: number,
    _fit: Fit,
    _roomName: string,
    _windowName: string,
    _blindCount: BlindCount,
    _blindSide: 'LHS' | 'RHS',
    _window: WindowMeasurement,
    _spec: Spec,
    _file: ProjectFile
  ): Promise<TableEntry> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 25mm Aluminium Venetian": function (
    _blindType: Blind,
    _index: number,
    _width: number,
    _height: number,
    _fit: Fit,
    _roomName: string,
    _windowName: string,
    _blindCount: BlindCount,
    _blindSide: 'LHS' | 'RHS',
    _window: WindowMeasurement,
    _spec: Spec,
    _file: ProjectFile
  ): Promise<TableEntry> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 50mm Aluminium Venetian": function (
    _blindType: Blind,
    _index: number,
    _width: number,
    _height: number,
    _fit: Fit,
    _roomName: string,
    _windowName: string,
    _blindCount: BlindCount,
    _blindSide: 'LHS' | 'RHS',
    _window: WindowMeasurement,
    _spec: Spec,
    _file: ProjectFile
  ): Promise<TableEntry> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 50mm Fauxwood Venetian": function (
    _blindType: Blind,
    _index: number,
    _width: number,
    _height: number,
    _fit: Fit,
    _roomName: string,
    _windowName: string,
    _blindCount: BlindCount,
    _blindSide: 'LHS' | 'RHS',
    _window: WindowMeasurement,
    _spec: Spec,
    _file: ProjectFile
  ): Promise<TableEntry> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 63mm Fauxwood Venetian": function (
    _blindType: Blind,
    _index: number,
    _width: number,
    _height: number,
    _fit: Fit,
    _roomName: string,
    _windowName: string,
    _blindCount: BlindCount,
    _blindSide: 'LHS' | 'RHS',
    _window: WindowMeasurement,
    _spec: Spec,
    _file: ProjectFile
  ): Promise<TableEntry> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 50mm Phoenixwood Venetian": function (
    _blindType: Blind,
    _index: number,
    _width: number,
    _height: number,
    _fit: Fit,
    _roomName: string,
    _windowName: string,
    _blindCount: BlindCount,
    _blindSide: 'LHS' | 'RHS',
    _window: WindowMeasurement,
    _spec: Spec,
    _file: ProjectFile
  ): Promise<TableEntry> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 63mm Phoenixwood Venetian": function (
    _blindType: Blind,
    _index: number,
    _width: number,
    _height: number,
    _fit: Fit,
    _roomName: string,
    _windowName: string,
    _blindCount: BlindCount,
    _blindSide: 'LHS' | 'RHS',
    _window: WindowMeasurement,
    _spec: Spec,
    _file: ProjectFile
  ): Promise<TableEntry> {
    throw new Error('Function not implemented.')
  },
  'Kinetics Mikronwood 50mm Venetian': function (
    _blindType: Blind,
    _index: number,
    _width: number,
    _height: number,
    _fit: Fit,
    _roomName: string,
    _windowName: string,
    _blindCount: BlindCount,
    _blindSide: 'LHS' | 'RHS',
    _window: WindowMeasurement,
    _spec: Spec,
    _file: ProjectFile
  ): Promise<TableEntry> {
    throw new Error('Function not implemented.')
  },
  'Santa Fe Woodlore Shutter': function (
    _blindType: Blind,
    _index: number,
    _width: number,
    _height: number,
    _fit: Fit,
    _roomName: string,
    _windowName: string,
    _blindCount: BlindCount,
    _blindSide: 'LHS' | 'RHS',
    _window: WindowMeasurement,
    _spec: Spec,
    _file: ProjectFile
  ): Promise<TableEntry> {
    throw new Error('Function not implemented.')
  },
  'Santa Fe Woodlore Plus Shutter': function (
    _blindType: Blind,
    _index: number,
    _width: number,
    _height: number,
    _fit: Fit,
    _roomName: string,
    _windowName: string,
    _blindCount: BlindCount,
    _blindSide: 'LHS' | 'RHS',
    _window: WindowMeasurement,
    _spec: Spec,
    _file: ProjectFile
  ): Promise<TableEntry> {
    throw new Error('Function not implemented.')
  },
  'Santa Fe Waterproof Woodlore Plus Shutter': function (
    _blindType: Blind,
    _index: number,
    _width: number,
    _height: number,
    _fit: Fit,
    _roomName: string,
    _windowName: string,
    _blindCount: BlindCount,
    _blindSide: 'LHS' | 'RHS',
    _window: WindowMeasurement,
    _spec: Spec,
    _file: ProjectFile
  ): Promise<TableEntry> {
    throw new Error('Function not implemented.')
  },
  'Santa Fe Normandy Shutter': function (
    _blindType: Blind,
    _index: number,
    _width: number,
    _height: number,
    _fit: Fit,
    _roomName: string,
    _windowName: string,
    _blindCount: BlindCount,
    _blindSide: 'LHS' | 'RHS',
    _window: WindowMeasurement,
    _spec: Spec,
    _file: ProjectFile
  ): Promise<TableEntry> {
    throw new Error('Function not implemented.')
  },
  'Roman Blind': function (
    _blindType: Blind,
    _index: number,
    _width: number,
    _height: number,
    _fit: Fit,
    _roomName: string,
    _windowName: string,
    _blindCount: BlindCount,
    _blindSide: 'LHS' | 'RHS',
    _window: WindowMeasurement,
    _spec: Spec,
    _file: ProjectFile
  ): Promise<TableEntry> {
    throw new Error('Function not implemented.')
  },
  'Separate Lining': function (
    _blindType: Blind,
    _index: number,
    _width: number,
    _height: number,
    _fit: Fit,
    _roomName: string,
    _windowName: string,
    _blindCount: BlindCount,
    _blindSide: 'LHS' | 'RHS',
    _window: WindowMeasurement,
    _spec: Spec,
    _file: ProjectFile
  ): Promise<TableEntry> {
    throw new Error('Function not implemented.')
  },
  'Unlined Curtain': function (
    _blindType: Blind,
    _index: number,
    _width: number,
    _height: number,
    _fit: Fit,
    _roomName: string,
    _windowName: string,
    _blindCount: BlindCount,
    _blindSide: 'LHS' | 'RHS',
    _window: WindowMeasurement,
    _spec: Spec,
    _file: ProjectFile
  ): Promise<TableEntry> {
    throw new Error('Function not implemented.')
  },
  'Lined Curtain': function (
    _blindType: Blind,
    _index: number,
    _width: number,
    _height: number,
    _fit: Fit,
    _roomName: string,
    _windowName: string,
    _blindCount: BlindCount,
    _blindSide: 'LHS' | 'RHS',
    _window: WindowMeasurement,
    _spec: Spec,
    _file: ProjectFile
  ): Promise<TableEntry> {
    throw new Error('Function not implemented.')
  },
  'Sheer Curtain': function (
    _blindType: Blind,
    _index: number,
    _width: number,
    _height: number,
    _fit: Fit,
    _roomName: string,
    _windowName: string,
    _blindCount: BlindCount,
    _blindSide: 'LHS' | 'RHS',
    _window: WindowMeasurement,
    _spec: Spec,
    _file: ProjectFile
  ): Promise<TableEntry> {
    throw new Error('Function not implemented.')
  },
  'Interlined Curtain': function (
    _blindType: Blind,
    _index: number,
    _width: number,
    _height: number,
    _fit: Fit,
    _roomName: string,
    _windowName: string,
    _blindCount: BlindCount,
    _blindSide: 'LHS' | 'RHS',
    _window: WindowMeasurement,
    _spec: Spec,
    _file: ProjectFile
  ): Promise<TableEntry> {
    throw new Error('Function not implemented.')
  }
}
