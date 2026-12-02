import {
  ProcessSheetInputValue,
  ProcessSheetErrorObject,
  isProcessSheetInputValueKinetics
} from '@shared/types/process/SubmitSheet.types'
import { Customer } from '@shared/types/worksheet/Customer.types'

const CUSTOMER_PAGE_NUMBER = 0
const MOTOR_ACCESSORIES_PAGE_NUMBER = 2

export function kineticsProcessSheetInputValueIsError(
  values: ProcessSheetInputValue,
  setError: (inputName: keyof ProcessSheetErrorObject, message: string, pageNumber: number) => void
) {
  if (!isProcessSheetInputValueKinetics(values))
    throw new Error('incorrect process sheet input value type for Kinetics')

  const customer: Customer = {
    customerName: values.customerName,
    reference: values.reference,
    salesConsultant: values.salesConsultant
  }

  if (!isCustomerValid(customer, setError)) return true

  const { remote, charger, smartHub } = values

  if (!isMotorAccessoryValid(remote, charger, smartHub, setError)) return true

  return false
}

function isCustomerValid(
  customer: Customer,
  setError: (inputName: keyof ProcessSheetErrorObject, message: string, pageNumber: number) => void
) {
  if (customer.customerName.trim().length === 0) {
    setError('customerName', 'Must contain a value', CUSTOMER_PAGE_NUMBER)
    return false
  }

  if (customer.reference.trim().length !== 10) {
    setError('reference', 'Must have a length of 10', CUSTOMER_PAGE_NUMBER)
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
