import { SelectGroup, SelectItem, SelectLabel } from '@/components/ui/select'
import { getSelectItemList } from '@/components/windowTable/utility/columnDefinitions'
import { windowTableColumnBase } from '@/components/windowTable/utility/columnDefinitions/defaultDefinition'
import EditableCell from '@/components/windowTable/utility/columnDefinitions/EditableCell'
import SelectValueCell from '@/components/windowTable/utility/columnDefinitions/SelectValueCell'
import { WindowFormTableFeatures } from '@/components/windowTable/utility/features'
import { capitalise } from '@/utility/general/capitalise'
import {
  KineticsRollerChainColour,
  KineticsRollerChainLength,
  KineticsRollerControlOption
} from '@/utility/process/tableEntry/kineticsRoller'
import { kineticsDestructureControlString } from '@/utility/process/tableEntry/shared/kinetics'

import { Blind } from '@shared/types/blind/blind.types'
import {
  KineticsRollerBottomRailColourOption,
  KineticsRollerBottomRailOption,
  KineticsRollerBracketColourOption,
  KineticsRollerBracketSizeOption,
  KineticsRollerConnectedBracketColourOption,
  KineticsRollerConnectedBracketOption,
  KineticsRollerDeluxeBottomRailColourOption,
  KineticsRollerDeluxeBottomRailOption,
  KineticsRollerRollOption
} from '@shared/types/spec/kineticsRoller.types'
import { ControlSideOption } from '@shared/types/spec/Spec.types'
import { isKineticsRollerTableEntry } from '@shared/types/tableEntry/kineticsRoller.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'
import { createColumnHelper } from '@tanstack/react-table'

const columnHelper = createColumnHelper<WindowFormTableFeatures, WindowTableEntry>()

export const kineticsRollerWindowTableColumnDefinition = columnHelper.columns([
  ...windowTableColumnBase,

  columnHelper.accessor(
    (row) => {
      if (!isKineticsRollerTableEntry(row.tableEntry)) return
      return row.tableEntry.roll
    },
    {
      id: 'roll',
      header: 'Roll',
      cell: (props) => (
        <SelectValueCell
          {...props}
          selectOptions={getSelectItemList(
            props.row.original.blindType,
            KineticsRollerRollOption as readonly string[]
          )}
        />
      )
    }
  ),

  columnHelper.accessor(
    (row) => {
      if (!isKineticsRollerTableEntry(row.tableEntry)) return
      return row.tableEntry.fabric
    },
    {
      id: 'fabric',
      header: 'Fabric'
    }
  ),

  columnHelper.accessor(
    (row) => {
      if (!isKineticsRollerTableEntry(row.tableEntry)) return
      const controlString = row.tableEntry.control
      const controlObject = kineticsDestructureControlString(controlString)
      if (typeof controlObject === 'undefined') return 'error'
      const { type } = controlObject
      return type
    },
    {
      size: 200,
      minSize: 150,
      maxSize: 300,
      id: 'controlType',
      header: 'Control Type',
      cell: (props) => (
        <SelectValueCell
          {...props}
          selectOptions={getSelectItemList(
            props.cell.row.original.blindType,
            KineticsRollerControlOption as readonly string[]
          )}
        />
      )
    }
  ),

  columnHelper.accessor(
    (row) => {
      if (!isKineticsRollerTableEntry(row.tableEntry)) return
      const controlString = row.tableEntry.control
      const controlObject = kineticsDestructureControlString(controlString)
      if (typeof controlObject === 'undefined') return 'error'
      const { colour } = controlObject
      return colour
    },
    {
      size: 200,
      minSize: 150,
      maxSize: 300,
      id: 'controlColour',
      header: 'Control Colour',
      cell: (props) => (
        <SelectValueCell
          {...props}
          selectOptions={getSelectItemList(
            props.cell.row.original.blindType,
            KineticsRollerChainColour as readonly string[]
          )}
        />
      )
    }
  ),

  columnHelper.accessor(
    (row) => {
      if (!isKineticsRollerTableEntry(row.tableEntry)) return
      const controlString = row.tableEntry.control
      const controlObject = kineticsDestructureControlString(controlString)
      if (typeof controlObject === 'undefined') return 'error'
      const { length } = controlObject
      return length
    },
    {
      size: 200,
      minSize: 150,
      maxSize: 300,
      id: 'controlLength',
      header: 'Control Length (mm)',
      cell: (props) => (
        <SelectValueCell
          {...props}
          selectOptions={getSelectItemList(
            props.cell.row.original.blindType,
            KineticsRollerChainLength as readonly string[]
          )}
        />
      )
    }
  ),

  columnHelper.accessor(
    (row) => {
      if (!isKineticsRollerTableEntry(row.tableEntry)) return
      return row.tableEntry['control side']
    },
    {
      id: 'control side',
      header: 'Control Side',
      cell: (props) => (
        <SelectValueCell
          {...props}
          selectOptions={getSelectItemList(
            props.cell.row.original.blindType,
            ControlSideOption as readonly string[]
          )}
        />
      )
    }
  ),

  columnHelper.accessor(
    (row) => {
      if (!isKineticsRollerTableEntry(row.tableEntry)) return
      return row.tableEntry['bottom rail']
    },
    {
      size: 200,
      minSize: 150,
      maxSize: 250,
      id: 'bottom rail',
      header: 'Bottom Rail',
      cell: (props) => (
        <SelectValueCell
          {...props}
          selectOptions={getKineticsRollerGetBottomRailSelectItemList(
            props.cell.row.original.blindType
          )}
        />
      )
    }
  ),

  columnHelper.accessor(
    (row) => {
      if (!isKineticsRollerTableEntry(row.tableEntry)) return
      return row.tableEntry.bracket
    },
    {
      size: 200,
      minSize: 150,
      maxSize: 250,
      id: 'bracket',
      header: 'Bracket',
      cell: (props) => (
        <SelectValueCell
          {...props}
          selectOptions={getKineticsRollerBracketSelectItemList(props.cell.row.original.blindType)}
        />
      )
    }
  ),

  columnHelper.accessor(
    (row) => {
      if (!isKineticsRollerTableEntry(row.tableEntry)) return
      return row.tableEntry.pelmet
    },
    {
      id: 'pelmet',
      header: 'Pelmet'
    }
  ),

  columnHelper.accessor(
    (row) => {
      if (!isKineticsRollerTableEntry(row.tableEntry)) return
      return row.tableEntry.butting.slice(0, 3)
    },
    {
      id: 'butting',
      header: 'Butting'
    }
  ),

  columnHelper.accessor(
    (row) => {
      if (!isKineticsRollerTableEntry(row.tableEntry)) return
      return row.tableEntry.remote
    },
    {
      id: 'remote',
      header: 'Remote',
      cell: EditableCell
    }
  ),

  columnHelper.accessor(
    (row) => {
      if (!isKineticsRollerTableEntry(row.tableEntry)) return
      return row.tableEntry.channel
    },
    {
      id: 'channel',
      header: 'Channel',
      cell: EditableCell
    }
  ),

  columnHelper.accessor(
    (row) => {
      if (!isKineticsRollerTableEntry(row.tableEntry)) return
      return row.tableEntry.price
    },
    {
      id: 'price',
      header: 'Price'
    }
  )
])

export function getKineticsRollerBracketSelectItemList(blindType: Blind) {
  const bracketColour = KineticsRollerBracketColourOption.map((colour) => capitalise(colour))
  const bracketSize = KineticsRollerBracketSizeOption.map((size) => capitalise(size))

  const output: React.JSX.Element[] = []

  for (const colour of bracketColour) {
    output.push(
      <SelectGroup key={`${blindType} bracket ${colour}`}>
        <SelectLabel>{colour}</SelectLabel>
        {bracketSize.map((size) => (
          <SelectItem value={getBracket(size, colour)} key={`${blindType} ${size} ${colour}`}>
            {getBracket(size, colour)}
          </SelectItem>
        ))}
      </SelectGroup>
    )
  }

  const connectedBracketColour = KineticsRollerConnectedBracketColourOption.map((colour) =>
    capitalise(colour)
  )

  const connectedBracketOption = KineticsRollerConnectedBracketOption.map((option) =>
    capitalise(option)
  )

  for (const option of connectedBracketOption) {
    output.push(
      <SelectGroup key={`${blindType} connected bracket ${option}`}>
        <SelectLabel>{option}</SelectLabel>
        {connectedBracketColour.map((colour) => (
          <SelectItem
            value={getBracket(option, colour)}
            key={`${blindType} ${option} ${colour} connected`}
          >
            {getBracket(option, colour)}
          </SelectItem>
        ))}
      </SelectGroup>
    )
  }

  return output
}

function getBracket(size: string, colour: string) {
  return `${size} - ${colour}`
}

export function getKineticsRollerGetBottomRailSelectItemList(blindType: Blind) {
  const bottomRailType = KineticsRollerBottomRailOption.map((t) => capitalise(t))
  const bottomRailColour = KineticsRollerBottomRailColourOption.map((c) => capitalise(c))

  const output: React.JSX.Element[] = []

  for (const railType of bottomRailType) {
    output.push(
      <SelectGroup key={`${blindType} bottom rail ${railType}`}>
        <SelectLabel>{railType}</SelectLabel>
        {bottomRailColour.map((colour) => (
          <SelectItem
            key={`${blindType} - ${railType} - ${colour}`}
            value={getBottomRail(railType, colour)}
          >
            {getBottomRail(railType, colour)}
          </SelectItem>
        ))}
      </SelectGroup>
    )
  }

  const deluxeBottomRailType = KineticsRollerDeluxeBottomRailOption.map((t) => capitalise(t))
  const deluxeBottomRailColour = KineticsRollerDeluxeBottomRailColourOption.map((c) =>
    capitalise(c)
  )

  for (const railType of deluxeBottomRailType) {
    output.push(
      <SelectGroup key={`${blindType} bottom rail ${railType}`}>
        <SelectLabel>{railType}</SelectLabel>
        {deluxeBottomRailColour.map((colour) => (
          <SelectItem
            key={`${blindType} - ${railType} - ${colour}`}
            value={getBottomRail(railType, colour)}
          >
            {getBottomRail(railType, colour)}
          </SelectItem>
        ))}
      </SelectGroup>
    )
  }

  return output
}

function getBottomRail(type: string, colour: string) {
  return `${type} - ${colour}`
}
