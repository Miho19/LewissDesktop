import {
  getKineticsUpdatedButtingPreProcessing,
  getKineticsUpdatedIndexPreProcessing
} from '@/utility/process/tableEntry/shared/kinetics'
import { Blind } from '@shared/types/blind/blind.types'
import { ProcessSheetSubmit } from '@shared/types/process/SubmitSheet.types'

import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'

export function preProcessKineticsCellular(
  _blindType: Blind,
  windowTableEntry: WindowTableEntry[],
  _submitType: ProcessSheetSubmit
) {
  const updatedIndex = getKineticsUpdatedIndexPreProcessing(windowTableEntry)

  const updatedButting = getKineticsUpdatedButtingPreProcessing(updatedIndex)

  return updatedButting
}
