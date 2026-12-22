import { Blind } from '../blind/blind.types'
import { ProjectFile, Room, WindowMeasurement } from '../Project.types'
import { BlindCount, Fit, WindowDisplay } from '../WindowDisplay.types'
import { KineticsCellularTableEntry } from './kineticsCellular.types'
import { KineticsMikronwoodTableEntry } from './kineticsMikronwood.types'
import { KineticsRollerTableEntry } from './kineticsRoller.types'
import { SantaFeShutterTableEntry } from './santaFeShutter.types'
import { LewissPhoenixwoodTableEntry } from './lewissPhoenixwood.types'
import { LewissAluminiumTableEntry } from '@shared/types/tableEntry/lewissAluminium.types'
import { LewissFauxwoodTableEntry } from '@shared/types/tableEntry/lewissFauxwood.types'
import { RomanTableEntry } from '@shared/types/tableEntry/roman.types'
import { CurtainTableEntry } from '@shared/types/tableEntry/curtain.types'
import { Spec } from '@shared/types/spec/Spec.types'

export type KineticsTableEntry =
  KineticsCellularTableEntry | KineticsRollerTableEntry | KineticsMikronwoodTableEntry

export type VenetianTableEntry =
  LewissAluminiumTableEntry | LewissFauxwoodTableEntry | LewissPhoenixwoodTableEntry

export type TableEntry =
  | KineticsTableEntry
  | VenetianTableEntry
  | SantaFeShutterTableEntry
  | RomanTableEntry
  | CurtainTableEntry

export type CreateTableEntryFn = (
  blindType: Blind,
  index: number,
  windowDisplay: WindowDisplay,
  room: Room,
  windowMeasurement: WindowMeasurement,
  entries: TableEntry[],
  file: ProjectFile
) => Promise<TableEntry[]>

export type CreateTableEntryFnProjectFile = (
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
) => Promise<TableEntry>

export type TableEntryCost = {
  cost: number
  netPrice: number
}
