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
  'Kinetics Light Filtering Roller Blind': kineticsProcessSheetInputValueIsError,
  "Lewis's 25mm Aluminium Venetian": function (
    values: ProcessSheetInputValue,
    setError: (
      inputName: keyof ProcessSheetErrorObject,
      message: string,
      pageNumber: number
    ) => void
  ): boolean {
    throw new Error('Function not implemented.')
  },
  "Lewis's 50mm Aluminium Venetian": function (
    values: ProcessSheetInputValue,
    setError: (
      inputName: keyof ProcessSheetErrorObject,
      message: string,
      pageNumber: number
    ) => void
  ): boolean {
    throw new Error('Function not implemented.')
  },
  "Lewis's 50mm Fauxwood Venetian": function (
    values: ProcessSheetInputValue,
    setError: (
      inputName: keyof ProcessSheetErrorObject,
      message: string,
      pageNumber: number
    ) => void
  ): boolean {
    throw new Error('Function not implemented.')
  },
  "Lewis's 63mm Fauxwood Venetian": function (
    values: ProcessSheetInputValue,
    setError: (
      inputName: keyof ProcessSheetErrorObject,
      message: string,
      pageNumber: number
    ) => void
  ): boolean {
    throw new Error('Function not implemented.')
  },
  "Lewis's 50mm Phoenixwood Venetian": function (
    values: ProcessSheetInputValue,
    setError: (
      inputName: keyof ProcessSheetErrorObject,
      message: string,
      pageNumber: number
    ) => void
  ): boolean {
    throw new Error('Function not implemented.')
  },
  "Lewis's 63mm Phoenixwood Venetian": function (
    values: ProcessSheetInputValue,
    setError: (
      inputName: keyof ProcessSheetErrorObject,
      message: string,
      pageNumber: number
    ) => void
  ): boolean {
    throw new Error('Function not implemented.')
  },
  'Kinetics Mikronwood 50mm Venetian': function (
    values: ProcessSheetInputValue,
    setError: (
      inputName: keyof ProcessSheetErrorObject,
      message: string,
      pageNumber: number
    ) => void
  ): boolean {
    throw new Error('Function not implemented.')
  },
  'Santa Fe Woodlore Shutter': function (
    values: ProcessSheetInputValue,
    setError: (
      inputName: keyof ProcessSheetErrorObject,
      message: string,
      pageNumber: number
    ) => void
  ): boolean {
    throw new Error('Function not implemented.')
  },
  'Santa Fe Woodlore Plus Shutter': function (
    values: ProcessSheetInputValue,
    setError: (
      inputName: keyof ProcessSheetErrorObject,
      message: string,
      pageNumber: number
    ) => void
  ): boolean {
    throw new Error('Function not implemented.')
  },
  'Santa Fe Waterproof Woodlore Plus Shutter': function (
    values: ProcessSheetInputValue,
    setError: (
      inputName: keyof ProcessSheetErrorObject,
      message: string,
      pageNumber: number
    ) => void
  ): boolean {
    throw new Error('Function not implemented.')
  },
  'Santa Fe Normandy Shutter': function (
    values: ProcessSheetInputValue,
    setError: (
      inputName: keyof ProcessSheetErrorObject,
      message: string,
      pageNumber: number
    ) => void
  ): boolean {
    throw new Error('Function not implemented.')
  },
  'Roman Blind': function (
    values: ProcessSheetInputValue,
    setError: (
      inputName: keyof ProcessSheetErrorObject,
      message: string,
      pageNumber: number
    ) => void
  ): boolean {
    throw new Error('Function not implemented.')
  },
  'Separate Lining': function (
    values: ProcessSheetInputValue,
    setError: (
      inputName: keyof ProcessSheetErrorObject,
      message: string,
      pageNumber: number
    ) => void
  ): boolean {
    throw new Error('Function not implemented.')
  },
  'Unlined Curtain': function (
    values: ProcessSheetInputValue,
    setError: (
      inputName: keyof ProcessSheetErrorObject,
      message: string,
      pageNumber: number
    ) => void
  ): boolean {
    throw new Error('Function not implemented.')
  },
  'Lined Curtain': function (
    values: ProcessSheetInputValue,
    setError: (
      inputName: keyof ProcessSheetErrorObject,
      message: string,
      pageNumber: number
    ) => void
  ): boolean {
    throw new Error('Function not implemented.')
  },
  'Sheer Curtain': function (
    values: ProcessSheetInputValue,
    setError: (
      inputName: keyof ProcessSheetErrorObject,
      message: string,
      pageNumber: number
    ) => void
  ): boolean {
    throw new Error('Function not implemented.')
  },
  'Interlined Curtain': function (
    values: ProcessSheetInputValue,
    setError: (
      inputName: keyof ProcessSheetErrorObject,
      message: string,
      pageNumber: number
    ) => void
  ): boolean {
    throw new Error('Function not implemented.')
  }
}
