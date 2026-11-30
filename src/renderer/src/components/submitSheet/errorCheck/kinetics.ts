import {
  ProcessSheetInputValue,
  ProcessSheetErrorObject
} from '@shared/types/process/SubmitSheet.types'

export function kineticsProcessSheetInputValueIsError(
  values: ProcessSheetInputValue,
  setError: (inputName: keyof ProcessSheetErrorObject, message: string, pageNumber: number) => void
) {
  return true
}

// function isCustomerValid(
//   customer: Customer,
//   setError: (inputName: keyof ProcessSheetErrorObject, message: string) => void
// ) {
//   let errorFound = false

//   if (customer.customerName.trim().length === 0) {
//     setError('customerName', 'Must contain a value')
//     errorFound = true
//   }

//   if (customer.reference.trim().length !== 10) {
//     setError('reference', 'Must have a length of 10')

//     errorFound = true
//   }

//   if (customer.salesConsultant.trim().length === 0) {
//     setError('salesConsultant', 'Must contain a value')

//     errorFound = true
//   }

//   return !errorFound
// }

// function isMotorAccessoryValid(
//   remote: number,
//   charger: number,
//   smartHub: number,
//   setError: (inputName: keyof ProcessSheetErrorObject, message: string) => void
// ) {
//   let errorFound = false

//   if (remote < 0) {
//     setError('remote', 'Must be a positive number')
//     errorFound = true
//   }

//   if (charger < 0) {
//     setError('charger', 'Must be a positive number')
//     errorFound = true
//   }

//   if (smartHub < 0) {
//     setError('smartHub', 'Must be a positive number')
//     errorFound = true
//   }

//   return !errorFound
// }
