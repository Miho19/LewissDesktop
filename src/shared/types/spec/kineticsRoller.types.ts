import { Blind } from '@shared/types/blind/blind.types'
import { Fabric } from '../Project.types'
import { Spec } from './Spec.types'
import { KineticsRollerBlindOptions } from '../blind/kinetics.types'

export type KineticsRollerSpec = {
  blindType: Blind
  fabric?: Fabric
  rollDirection: string
  bracketColour: string
  bottomRailType: string
  bottomRailColour: string
  chainColour: string
  controlSide: string
  motorisation?: string
  pelmetType?: string
  customColour: boolean
  inlineBracket: boolean
  intermediateBracket: boolean
  combaBracket: boolean
  remoteQty: number
  usbCableQty: number
  smartLinkHubQty: number
}

export function isKineticsRollerSpec(spec: Spec): spec is KineticsRollerSpec {
  if (typeof spec === 'undefined') return false
  if (!('blindType' in spec)) return false

  const { blindType } = spec

  return (KineticsRollerBlindOptions as readonly string[]).includes(blindType)
}

export const KineticsRollerRollOption = ['front', 'back'] as const

export const KineticsRollerBracketColourOption = ['white', 'cream', 'grey', 'black'] as const

export const KineticsRollerBracketSizeOption = [
  '40mm',
  '55mm',
  'combo front',
  'combo back'
] as const

export const KineticsRollerConnectedBracketOption = ['inline', 'intermediate'] as const
export const KineticsRollerConnectedBracketColourOption = ['white', 'black'] as const

export const KineticsRollerBottomRailOption = ['round', 'oval', 'flat bottom'] as const

export const KineticsRollerBottomRailColourOption = [
  'pearl white',
  'ivory',
  'canvas cloth',
  'champagne',
  'bright silver',
  'pewter',
  'spice',
  'cocoa',
  'electric cow',
  'black',
  'anodised'
]

export const KineticsRollerDeluxeBottomRailOption = ['deluxe'] as const
export const KineticsRollerDeluxeBottomRailColourOption = ['anodised', 'white', 'black'] as const
