import { Fabric, ProjectFile, Room } from '@shared/types/Project.types'
import { Spec } from '@shared/types/spec/Spec.types'

export type ProcessFile = {
  schema: string
  schemaVersion: number
  kind: string
  scheduleRef: string
  invoiceNumber: string
  createdAt: string
  createdBy: string
  build: string
  customer: Customer
  salesConsultant: string
  measurer: string
  measurementSource: string
  pricingType: string
  newBuild: boolean
  order: Order
  lines: Line[]
  rooms: Room[]
}

type Customer = {
  reference: string
  name: string
  phone: string
  email: string
  address: string
  addressNumber: string
  addressStreet: string
  addressSuburb: string
  addressCity: string
  addressPostcode: string
  latitude: number
  longitude: number
}

export type Order = {
  grandTotalNet: number
  roomsNetTotal: number
  callOutFee: number
  colourSurcharges: unknown[]
  colourSurchargeTotal: number
  extraChargesTotal: number
  installDiscount: number
  specialDiscount: number
  isNewBuild: boolean
  reference: string
  bankAccount: string
  deliveryWeeks: number
  guaranteeYears: number
  curtainCount: number
  blindCount: number
  pricingType: string
  measurementsText: string
  deposit: number
}

export type Line = {
  line: number
  roomId: string
  room: string
  roomIndex: number
  slot: string
  productId: string
  product: string
  isCurtain: boolean
  heading: string
  description: string
  printedWindows: string[]
  operation: string
  fabric: Fabric
  lining: any
  length: any
  spec: Spec
  offer?: string
  offerLabel?: string
  offerDiscount: number
  gross: number
  net: number
  covers: Cover[]
}

export type Cover = {
  windowId: string
  name: string
  scheduleCode: any
  width: number
  height: number
  fitting: string
  fixingType: string
  controlSide: string
  notSquare: boolean
}

export function isProcessFile(file: unknown): file is ProcessFile {
  if (file == null) return false
  if (typeof file !== 'object') return false

  if (!('scheduleRef' in file)) return false
  if (!('invoiceNumber' in file)) return false
  if (!('customer' in file)) return false
  if (!('salesConsultant' in file)) return false
  if (!('measurer' in file)) return false

  if (!('order' in file)) return false
  if (!('lines' in file)) return false
  if (!('rooms' in file)) return false

  return true
}
