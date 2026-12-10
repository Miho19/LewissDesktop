import { createColumn } from '@main/worksheetPDF/shared'
import { isProcessFile, ProcessFile } from '@shared/types/process/Process.types'
import { isProjectFile, ProjectFile } from '@shared/types/Project.types'
import { InstallCustomer, InstallWorksheet } from '@shared/types/worksheet/InstallWorksheet.types'
import { Column, Content, ContentStack, ContentText } from 'pdfmake/interfaces'

export async function getCustomerHeaderAsync(
  customer: InstallCustomer,
  worksheet: InstallWorksheet,
  file: ProjectFile | ProcessFile
) {
  const customerInformation = getCustomerInformationStack(customer)
  const worksheetInformation = getWorksheetInformationStack(worksheet, file)

  const columns: Column[] = [{ text: '', width: '*' }]

  columns.unshift({ stack: [customerInformation], width: 'auto' })
  columns.push({ stack: [worksheetInformation], width: 'auto', noWrap: true })

  const content: Content = {
    columns: columns,
    margin: [0, 0, 0, 15]
  }

  return content
}

function getNewBuildStatus(file: ProjectFile | ProcessFile) {
  if (isProjectFile(file)) {
    if (file.newBuild.toLocaleLowerCase().includes('yes')) return 'Yes'
    if (file.newBuild.toLocaleLowerCase().includes('no')) return 'No'

    return 'No'
  }

  if (isProcessFile(file)) {
    return file.order.isNewBuild ? 'Yes' : 'No'
  }

  return 'No'
}

function getCustomerInformationStack(customer: InstallCustomer) {
  const {
    customerName,
    phone,
    email,
    addressNumber,
    addressStreet,
    addressSuburb,
    addressCity,
    addressPostcode
  } = customer

  const customerNameText: ContentText = {
    text: customerName,
    fontSize: 32,
    bold: true,
    marginBottom: 5,
    noWrap: true
  }

  const phoneText: ContentText = {
    text: phone
  }

  const emailText: ContentText = {
    text: email,
    marginBottom: 10
  }

  const addressLine1: ContentText = {
    text: `${addressNumber} ${addressStreet}`
  }

  const addressLine2: ContentText = {
    text: `${addressSuburb}`
  }

  const addressLine3: ContentText = {
    text: `${addressCity} ${addressPostcode}`
  }

  const stack: ContentStack = {
    stack: [customerNameText, phoneText, emailText, addressLine1, addressLine2, addressLine3],
    unbreakable: true
  }

  return stack
}

// we make column for customer info <----> worksheet info (ref, blind count, consultant name, consultant phone, consultant email, newBuild )

function getWorksheetInformationStack(
  worksheet: InstallWorksheet,
  file: ProjectFile | ProcessFile
) {
  const { customer } = worksheet

  const reference = getColumn('Reference', customer.reference)
  const blindCount = getColumn('Blind Count', `${worksheet.windowTableEntryList.length}`)
  const newBuild = getColumn('New Build', getNewBuildStatus(file))
  const consultantName = getColumn('Consultant', worksheet.customer.salesConsultant)
  const consultantPhoneNumber = getColumn(' ', worksheet.customer.salesConsultantPhoneNumber)

  const content: ContentStack = {
    stack: [reference, blindCount, newBuild, consultantName, consultantPhoneNumber],
    unbreakable: true
  }

  return content
}

function getColumn(leftName: string, rightValue: string) {
  const key: Column = {
    text: leftName,
    width: 'auto',
    alignment: 'left',
    noWrap: true,
    bold: true,
    marginBottom: 5
  }

  const value: Column = {
    text: rightValue,
    width: '*',
    alignment: 'right',
    noWrap: true,
    marginBottom: 5
  }

  return createColumn(key, value)
}
