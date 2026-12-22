import { Blind } from '@shared/types/blind/blind.types'

export function windowTableEntryThrowError(blindType: Blind, errorMessage: string) {
  const error: Error = {
    name: blindType,
    message: errorMessage
  }

  throw error
}
