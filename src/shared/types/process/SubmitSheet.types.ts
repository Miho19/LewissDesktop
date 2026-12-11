import { Blind } from '@shared/types/blind/blind.types'
import { KineticsCellularBlind, KineticsRollerBlind } from '@shared/types/blind/kinetics.types'
import { SantaFeShutterBlind } from '@shared/types/blind/santaFe.types'
import { KineticsMikronwood, VenetianBlind } from '@shared/types/blind/venetian.types'

export type ProcessSheetCustomerInformation = {
  customerName: string
  customerNumber: string
  invoiceNumber: string
  salesConsultant: string
}

export type ProcessSheetInputBase = {
  factoryInstructions: string
  installInstructions: string
} & ProcessSheetCustomerInformation

export type KineticsProcessSheetInputValue = {
  blindType: Extract<Blind, KineticsCellularBlind | KineticsRollerBlind | KineticsMikronwood>
  remote: number
  charger: number
  smartHub: number
} & ProcessSheetInputBase

export type SantaFeShutterProcessInputValue = {
  blindType: Extract<Blind, SantaFeShutterBlind>
} & ProcessSheetInputBase

export type VenetianProcessInputValue = {
  blindType: Extract<Blind, Exclude<VenetianBlind, 'Kinetics Mikronwood 50mm Venetian'>>
} & ProcessSheetInputBase

type ProcessSheetInputAll =
  KineticsProcessSheetInputValue | SantaFeShutterProcessInputValue | VenetianProcessInputValue

export type ProcessSheetInputValue = ProcessSheetInputAll

type KeysOfUnion<T> = T extends T ? keyof T : never

export type ProcessSheetErrorObject = {
  [k in KeysOfUnion<ProcessSheetInputValue>]: {
    isError: boolean
    message: string
  }
}

export type ProcessSheetInputValueIsErrorFn = (
  values: ProcessSheetInputValue,
  setError: (inputName: keyof ProcessSheetErrorObject, message: string, pageNumber: number) => void
) => boolean

export function isProcessSheetInputValueKinetics(
  inputValue: ProcessSheetInputValue
): inputValue is KineticsProcessSheetInputValue {
  if (!('remote' in inputValue)) return false
  if (!('charger' in inputValue)) return false
  if (!('smartHub' in inputValue)) return false
  return true
}

export const ProcessSheetSubmitOption = ['process', 'install'] as const

export type ProcessSheetSubmit = (typeof ProcessSheetSubmitOption)[number]

export const ProcessSheetFactoryDiscountWindowareOption = [
  '10% off',
  '20% off',
  'free motorisation'
] as const

export const ProcessSheetFactoryDiscountOption = [
  ...ProcessSheetFactoryDiscountWindowareOption,
  'none'
] as const

export type ProcessSheetFactoryDiscount = (typeof ProcessSheetFactoryDiscountOption)[number]
