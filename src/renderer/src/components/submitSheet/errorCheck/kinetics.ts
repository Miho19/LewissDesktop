import {
  ProcessSheetInputValue,
  ProcessSheetErrorObject,
  isProcessSheetInputValueKinetics,
  ProcessSheetCustomerInformation
} from '@shared/types/process/SubmitSheet.types'

const CUSTOMER_PAGE_NUMBER = 0
const MOTOR_ACCESSORIES_PAGE_NUMBER = 2

export function kineticsProcessSheetInputValueIsError(
  values: ProcessSheetInputValue,
  setError: (inputName: keyof ProcessSheetErrorObject, message: string, pageNumber: number) => void
) {
  if (!isProcessSheetInputValueKinetics(values))
    throw new Error('incorrect process sheet input value type for Kinetics')

  const customer: ProcessSheetCustomerInformation = {
    customerName: values.customerName,
    customerNumber: values.customerNumber,
    invoiceNumber: values.invoiceNumber,
    salesConsultant: values.salesConsultant
  }

  if (!isCustomerValid(customer, setError)) return true

  const { remote, charger, smartHub } = values

  if (!isMotorAccessoryValid(remote, charger, smartHub, setError)) return true

  return false
}

function isCustomerValid(
  customer: ProcessSheetCustomerInformation,
  setError: (inputName: keyof ProcessSheetErrorObject, message: string, pageNumber: number) => void
) {
  if (customer.customerName.trim().length === 0) {
    setError('customerName', 'Must contain a value', CUSTOMER_PAGE_NUMBER)
    return false
  }

  const customerNumberAdjusted = customer.customerNumber.trim()

  if (customerNumberAdjusted.length < 5) {
    setError('customerNumber', 'Length must be at least 5', CUSTOMER_PAGE_NUMBER)
    return false
  }

  if (customerNumberAdjusted.length > 6) {
    setError('customerNumber', 'Maximum length is 6', CUSTOMER_PAGE_NUMBER)
    return false
  }

  const invoiceNumberAdjusted = customer.invoiceNumber.trim()
  if (invoiceNumberAdjusted.length !== 5) {
    setError('invoiceNumber', 'Length must be 5', CUSTOMER_PAGE_NUMBER)
    return false
  }

  if (customer.salesConsultant.trim().length === 0) {
    setError('salesConsultant', 'Must contain a value', CUSTOMER_PAGE_NUMBER)
    return false
  }

  return true
}

function isMotorAccessoryValid(
  remote: number,
  charger: number,
  smartHub: number,
  setError: (inputName: keyof ProcessSheetErrorObject, message: string, pageNumber: number) => void
) {
  if (remote < 0) {
    setError('remote', 'Must be a positive number', MOTOR_ACCESSORIES_PAGE_NUMBER)
    return false
  }

  if (charger < 0) {
    setError('charger', 'Must be a positive number', MOTOR_ACCESSORIES_PAGE_NUMBER)
    return false
  }

  if (smartHub < 0) {
    setError('smartHub', 'Must be a positive number', MOTOR_ACCESSORIES_PAGE_NUMBER)
    return false
  }

  return true
}
