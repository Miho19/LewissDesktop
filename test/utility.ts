import { Blind } from '@shared/types/blind/blind.types'
import exampleProjectFile from './fixtures/projectFile.json'
import { ProjectFile } from '@shared/types/Project.types'
import { getWindowDisplayList } from '@/utility/process/windowDisplay/getWindowDisplayList'
import { getBlindTypeFromSpec } from '@/utility/process/windowDisplay/getBlindTypeFromSpec'
import { WindowDisplay } from '@shared/types/WindowDisplay.types'
import kineticsCellularPricingSchedule from './fixtures/kinetics-cellular-pricing-schedule.json'
import kineticsRollerBlockoutLightFilteringPricingSchedule from './fixtures/kinetics-roller-blockout-lightfiltering-pricing-schedule.json'
import kineticsRollerSunscreenPricingSchedule from './fixtures/kinetics-roller-sunscreen-pricing-schedule.json'
import kineticsMikronwoodPricingSchedule from './fixtures/kinetics-mikronwood-pricing-schedule.json'
import lewissAluminiumPricingSchedule from './fixtures/lewiss-aluminium-venetian-pricing-schedule.json'
import lewissFauxwoodPricingSchedule from './fixtures/lewiss-fauxwood-pricing-schedule.json'
import lewissPhoenixwoodPricingSchedule from './fixtures/lewiss-phoenixwood-pricing-schedule.json'
import santaFeShutterPricingSchedule from './fixtures/santaFeShutterPricingSchedule.json'
import kineticsAccessorySchedule from './fixtures/kinetics-accessories.json'
import venetianAccessorySchedule from './fixtures/venetian-accessories.json'
import { AccessorySchedule, PricingSchedule } from '@shared/types/pricing/pricingSchedule.types'

import kineticsCellularProcessFile from './fixtures/processFileCellular.json'
import kineticsRollerProcessFile from './fixtures/processFileRoller.json'
import kineticsMikronwoodProcessFile from './fixtures/processFileMikronwood.json'

import { ProcessFile } from '@shared/types/process/Process.types'
import { TableEntry } from '@shared/types/tableEntry/TableEntry.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'

import kineticsCellularProjectFile from './fixtures/project-file-kinetics-cellular.json'

export function getWindowDisplayAndProjectFile(blindType: Blind) {
  const projectFile = getExampleProjectFile()
  const filteredList = getFilterWindowDisplay(blindType, projectFile)

  return { windowDisplayList: filteredList, projectFile }
}

export function getExampleProjectFile(blindType?: Blind) {
  if (blindType == null) {
    const projectFile: ProjectFile = JSON.parse(JSON.stringify(exampleProjectFile))
    return projectFile
  }

  let fileType: unknown
  switch (blindType) {
    case 'Kinetics 10mm Cellular Blind':
      fileType = kineticsCellularProjectFile
      break
    default:
      throw new Error(`blindType: ${blindType} does not have an unique file`)
  }

  return JSON.parse(JSON.stringify(fileType))
}

export function getExampleProcessFile(blindType: Blind): ProcessFile {
  let fileType: unknown

  switch (blindType) {
    case 'Kinetics 10mm Cellular Blind':
      fileType = kineticsCellularProcessFile
      break
    case 'Kinetics Blockout Roller Blind':
    case 'Kinetics Light Filtering Roller Blind':
    case 'Kinetics Sunscreen Roller Blind':
      fileType = kineticsRollerProcessFile
      break
    case 'Kinetics Mikronwood 50mm Venetian':
      fileType = kineticsMikronwoodProcessFile
      break
    default:
      throw new Error(`${blindType} does not have an example process file`)
  }

  return JSON.parse(JSON.stringify(fileType))
}

function getFilterWindowDisplay(blindType: Blind, file: ProjectFile) {
  const windowDisplayList = getWindowDisplayList(file)
  if (typeof windowDisplayList === 'undefined') throw new Error('Window display list is undefined')

  const output: WindowDisplay[] = []

  for (const w of windowDisplayList) {
    const { spec } = w
    const windowBlindType = getBlindTypeFromSpec(spec)
    if (typeof windowBlindType === 'undefined') continue
    if (windowBlindType !== blindType) continue
    output.push(w)
  }

  return output
}

export function getExamplePricingSchedule(blindType: Blind): PricingSchedule {
  switch (blindType) {
    case 'Kinetics 10mm Cellular Blind':
    case 'Kinetics 20mm Cellular Blind':
      return kineticsCellularPricingSchedule
    case 'Kinetics Blockout Roller Blind':
    case 'Kinetics Light Filtering Roller Blind':
      return kineticsRollerBlockoutLightFilteringPricingSchedule
    case 'Kinetics Sunscreen Roller Blind':
      return kineticsRollerSunscreenPricingSchedule
    case 'Kinetics Mikronwood 50mm Venetian':
      return kineticsMikronwoodPricingSchedule
    case "Lewis's 25mm Aluminium Venetian":
    case "Lewis's 50mm Aluminium Venetian":
      return lewissAluminiumPricingSchedule
    case "Lewis's 50mm Fauxwood Venetian":
    case "Lewis's 63mm Fauxwood Venetian":
      return lewissFauxwoodPricingSchedule
    case "Lewis's 50mm Phoenixwood Venetian":
    case "Lewis's 63mm Phoenixwood Venetian":
      return lewissPhoenixwoodPricingSchedule
    case 'Santa Fe Normandy Shutter':
    case 'Santa Fe Waterproof Woodlore Plus Shutter':
    case 'Santa Fe Woodlore Plus Shutter':
    case 'Santa Fe Woodlore Shutter':
      return santaFeShutterPricingSchedule

    default:
      throw new Error(`${blindType} does not have a pricing schedule`)
  }
}

export function getExampleAccessorySchedule(blindType: Blind): AccessorySchedule {
  switch (blindType) {
    case 'Kinetics 10mm Cellular Blind':
    case 'Kinetics 20mm Cellular Blind':
    case 'Kinetics Blockout Roller Blind':
    case 'Kinetics Light Filtering Roller Blind':
    case 'Kinetics Sunscreen Roller Blind':
    case 'Kinetics Mikronwood 50mm Venetian':
      return kineticsAccessorySchedule
    case "Lewis's 25mm Aluminium Venetian":
    case "Lewis's 50mm Aluminium Venetian":
    case "Lewis's 50mm Fauxwood Venetian":
    case "Lewis's 63mm Fauxwood Venetian":
    case "Lewis's 50mm Phoenixwood Venetian":
    case "Lewis's 63mm Phoenixwood Venetian":
      return venetianAccessorySchedule
    default:
      throw new Error(`${blindType} does not have a accessory schedule`)
  }
}

export function tableEntryListMapToWindowTableEntryList(
  blindType: Blind,
  tableEntryList: TableEntry[]
) {
  const windowTableEntryList = tableEntryList.map((t, index) => {
    const newEntry: WindowTableEntry = {
      blindType,
      roomId: 'test room',
      windowId: index.toString(),
      tableEntry: t
    }
    return newEntry
  })

  return windowTableEntryList
}
