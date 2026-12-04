import { InstallCustomer } from '@shared/types/worksheet/InstallWorksheet.types'
import { Column, ContentImage, ContentStack, ContentText } from 'pdfmake/interfaces'

export async function getCustomerHeaderAsync(customer: InstallCustomer) {
  const logo = await getLewissLogoAsync()

  const customerInformation = getCustomerInformationStack(customer)

  const column: Column = {
    marginBottom: 10,
    columns: [customerInformation, { text: '', width: '*' }, logo]
  }

  return column
}

async function getLewissLogoAsync() {
  const lewissLogo = await import('../../../resources/lewissLogoBlack.png?inline')
  const logo: ContentImage = {
    image: lewissLogo.default,
    width: 128
  }

  return logo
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
    stack: [customerNameText, phoneText, emailText, addressLine1, addressLine2, addressLine3]
  }

  return stack
}
