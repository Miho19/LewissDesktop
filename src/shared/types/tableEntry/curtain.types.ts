import { Fit } from '@shared/types/WindowDisplay.types'

export type CurtainTableEntry = {
  index: number
  location: string
  width: number
  height: number
  fit: Fit
  price: string
  'net price': string
}
