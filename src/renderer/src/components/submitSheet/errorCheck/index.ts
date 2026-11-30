import { kineticsProcessSheetInputValueIsError } from '@/components/submitSheet/errorCheck/kinetics'
import { Blind } from '@shared/types/blind/blind.types'
import {
  ProcessSheetInputValueIsErrorFn,
  ProcessSheetErrorObject,
  ProcessSheetInputValue
} from '@shared/types/process/SubmitSheet.types'

export function processSheetIsError(
  blindType: Blind,
  values: ProcessSheetInputValue,
  setError: (inputName: keyof ProcessSheetErrorObject, message: string, pageNumber: number) => void
) {
  const errorCheckFn = map[blindType]
  if (typeof errorCheckFn === 'undefined')
    throw new Error(`${blindType} does not have an error check function`)
  return errorCheckFn(values, setError)
}

const map: Record<Blind, ProcessSheetInputValueIsErrorFn> = {
  'Kinetics 10mm Cellular Blind': kineticsProcessSheetInputValueIsError,
  'Kinetics 20mm Cellular Blind': kineticsProcessSheetInputValueIsError,
  'Kinetics Sunscreen Roller Blind': kineticsProcessSheetInputValueIsError,
  'Kinetics Blockout Roller Blind': kineticsProcessSheetInputValueIsError,
  'Kinetics Light Filtering Roller Blind': kineticsProcessSheetInputValueIsError
}
