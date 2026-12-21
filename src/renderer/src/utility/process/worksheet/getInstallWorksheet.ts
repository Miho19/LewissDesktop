import { getStaffList } from '@/hook/useStaffList'
import { getWorksheetExtraCostFunctionMap } from '@/utility/process/worksheet/cost'
import { Blind } from '@shared/types/blind/blind.types'
import { isProcessFile, ProcessFile } from '@shared/types/process/Process.types'
import { ProcessSheetInputValue } from '@shared/types/process/SubmitSheet.types'
import { isProjectFile, ProjectFile } from '@shared/types/Project.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'
import { CustomerPersonalInformation } from '@shared/types/worksheet/Customer.types'
import {
  InstallCustomer,
  InstallWindowTableEntry,
  InstallWorksheet
} from '@shared/types/worksheet/InstallWorksheet.types'

export function getWorksheetReference(customerNumber: string, invoiceNumber: string) {
  return `${customerNumber}-${invoiceNumber}`
}

export async function getInstallWorksheetAsync(
  windowTableEntryList: WindowTableEntry[],
  processSheetInputValue: ProcessSheetInputValue,
  file: ProjectFile | ProcessFile
) {
  const blindType = windowTableEntryList[0].blindType
  const installCustomer = await getInstallCustomer(processSheetInputValue, file)
  const installInstructions = processSheetInputValue.installInstructions
  const installWindowTableEntryList = getInstallWindowTableEntryList(windowTableEntryList)

  // we can get some performance here by not requiring to calculate the price
  // just doing the first implement of this
  const extraList = await getExtraList(
    blindType,
    windowTableEntryList,
    processSheetInputValue,
    file
  )

  const installWorksheet: InstallWorksheet = {
    blindType,
    customer: installCustomer,
    windowTableEntryList: installWindowTableEntryList,
    installInstructions: installInstructions,
    extraList: extraList
  }

  return installWorksheet
}

async function getExtraList(
  blindType: Blind,
  windowTableEntryList: WindowTableEntry[],
  processSheetInputValue: ProcessSheetInputValue,
  file: ProjectFile | ProcessFile
) {
  const getWorksheetExtraCostFn = getWorksheetExtraCostFunctionMap[blindType]
  if (typeof getWorksheetExtraCostFn === 'undefined')
    throw new Error(`${blindType} does not have a get worksheet extra cost function`)

  const extraCostList = await getWorksheetExtraCostFn(
    blindType,
    windowTableEntryList,
    processSheetInputValue,
    file
  )

  return extraCostList
}

function getInstallWindowTableEntryList(windowTableEntryList: WindowTableEntry[]) {
  return windowTableEntryList.map((w) => {
    const { blindType, roomId, windowId, tableEntry } = w
    const { price: _price, 'net price': _netPrice, ...rest } = tableEntry

    const newEntry: InstallWindowTableEntry = {
      blindType,
      roomId,
      windowId,
      tableEntry: rest
    }
    return newEntry
  })
}

async function getInstallCustomer(
  processInputSheetValue: ProcessSheetInputValue,
  file: ProjectFile | ProcessFile
) {
  const { customerName, customerNumber, invoiceNumber, salesConsultant } = processInputSheetValue

  const reference = getWorksheetReference(customerNumber, invoiceNumber)

  const personalInformation = getPersonalCustomerInformation(file)

  const salesConsultantPhoneNumber = await getSalesConsultantPhone(salesConsultant)

  const installCustomer: InstallCustomer = {
    customerName,
    reference,
    salesConsultant,
    salesConsultantPhoneNumber,
    ...personalInformation
  }

  return installCustomer
}

async function getSalesConsultantPhone(salesConsultant: string) {
  const staffList = await getStaffList()

  const consultant = staffList.consultants.find(
    (c) => c.name.localeCompare(salesConsultant, undefined, { sensitivity: 'base' }) === 0
  )

  if (typeof consultant === 'undefined')
    throw new Error(`${salesConsultant} does not exist in staff list`)

  return consultant.phone
}

function getPersonalCustomerInformation(file: ProjectFile | ProcessFile) {
  if (isProjectFile(file)) {
    const customer: CustomerPersonalInformation = {
      phone: file.phone,
      email: file.email,
      address: file.address,
      addressNumber: file.addressNumber,
      addressStreet: file.addressStreet,
      addressSuburb: file.addressSuburb,
      addressCity: file.addressCity,
      addressPostcode: file.addressPostcode,
      latitude: file.latitude,
      longitude: file.longitude
    }

    return customer
  }

  if (isProcessFile(file)) {
    const f = file.customer
    const customer: CustomerPersonalInformation = {
      phone: f.phone,
      email: f.email,
      address: f.address,
      addressNumber: f.addressNumber,
      addressStreet: f.addressStreet,
      addressSuburb: f.addressSuburb,
      addressCity: f.addressCity,
      addressPostcode: f.addressPostcode,
      latitude: f.latitude,
      longitude: f.longitude
    }
    return customer
  }

  throw new Error('Invalid file format')
}

//   const {
//     customerName,
//     customerNumber,
//     invoiceNumber,
//     salesConsultant,
//     factoryInstructions,
//     installInstructions
//   } = processSheetInputValue

//   const customer: Customer = {
//     customerName,
//     reference: getReference(customerNumber, invoiceNumber),
//     salesConsultant
//   }

//   const worksheet: Worksheet = {
//     blindType,
//     customer,
//     worksheetCost,
//     windowTableEntryList: windowTableEntryList,
//     factoryInstructions,
//     installInstructions
//   }

//   return worksheet
