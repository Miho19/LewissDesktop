import { processPageTableBaseColumnDef } from '@/components/processPageForm/columnDef/defaultDef'
import ProcessPageEditableCell from '@/components/processPageForm/columnDef/ProcessPageEditableCell'
import ProcessPageSelectValueCell from '@/components/processPageForm/columnDef/ProcessPageSelectValueCell'
import { ProcessPageTableFeatures } from '@/components/processPageForm/ProcessPageTableUtility'
import { getSelectItemList } from '@/components/windowTable/utility/columnDefinitions/getWindowFormTableColumnDef'
import { kineticsMikronwoodControlOption } from '@/utility/process/tableEntry/kineticsMikronwood/getKineticsMikronwoodControlCost'
import { kineticsMikronwoodFasciaOption } from '@/utility/process/tableEntry/kineticsMikronwood/getKineticsMikronwoodFasciaCost'
import { kineticsMikronwoodHoldDownBracketOption } from '@/utility/process/tableEntry/kineticsMikronwood/getKineticsMikronwoodHoldDownBracketCost'
import { ControlSideOption } from '@shared/types/spec/Spec.types'
import { isKineticsMikronwoodTableEntry } from '@shared/types/tableEntry/kineticsMikronwood.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'
import { createColumnHelper } from '@tanstack/react-table'

const columnHelper = createColumnHelper<typeof ProcessPageTableFeatures, WindowTableEntry>()

export const kineticsMikronwoodProcessPageTableColumnDef = columnHelper.columns([
  ...processPageTableBaseColumnDef,
  columnHelper.accessor(
    (row) => {
      if (!isKineticsMikronwoodTableEntry(row.tableEntry)) return
      return row.tableEntry.colour
    },
    {
      id: 'colour',
      header: 'Colour'
    }
  ),

  columnHelper.accessor(
    (row) => {
      if (!isKineticsMikronwoodTableEntry(row.tableEntry)) return
      return row.tableEntry.control
    },
    {
      id: 'control',
      header: 'Control',
      size: 200,
      minSize: 150,
      maxSize: 250,
      cell: (props) => (
        <ProcessPageSelectValueCell
          {...props}
          selectOptions={getSelectItemList(
            props.cell.row.original.blindType,
            kineticsMikronwoodControlOption as readonly string[]
          )}
        />
      )
    }
  ),

  columnHelper.accessor(
    (row) => {
      if (!isKineticsMikronwoodTableEntry(row.tableEntry)) return
      return row.tableEntry['control side']
    },
    {
      id: 'control side',
      header: 'Control Side',
      size: 200,
      minSize: 150,
      maxSize: 250,
      cell: (props) => (
        <ProcessPageSelectValueCell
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
      if (!isKineticsMikronwoodTableEntry(row.tableEntry)) return
      return row.tableEntry['tilt side']
    },
    {
      id: 'tilt side',
      header: 'Tilt Side',
      size: 200,
      minSize: 150,
      maxSize: 250,
      cell: (props) => (
        <ProcessPageSelectValueCell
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
      if (!isKineticsMikronwoodTableEntry(row.tableEntry)) return
      return row.tableEntry.fascia
    },
    {
      id: 'fascia',
      header: 'Fascia',
      size: 200,
      minSize: 150,
      maxSize: 250,
      cell: (props) => (
        <ProcessPageSelectValueCell
          {...props}
          selectOptions={getSelectItemList(
            props.cell.row.original.blindType,
            kineticsMikronwoodFasciaOption as readonly string[]
          )}
        />
      )
    }
  ),

  columnHelper.accessor(
    (row) => {
      if (!isKineticsMikronwoodTableEntry(row.tableEntry)) return
      return row.tableEntry['hold down bracket']
    },
    {
      id: 'hold down bracket',
      header: 'Hold Down Bracket',
      size: 200,
      minSize: 150,
      maxSize: 250,
      cell: (props) => (
        <ProcessPageSelectValueCell
          {...props}
          selectOptions={getSelectItemList(
            props.cell.row.original.blindType,
            kineticsMikronwoodHoldDownBracketOption as readonly string[]
          )}
        />
      )
    }
  ),

  columnHelper.accessor(
    (row) => {
      if (!isKineticsMikronwoodTableEntry(row.tableEntry)) return
      return row.tableEntry.butting.slice(0, 3)
    },
    {
      id: 'butting',
      header: 'Butting'
    }
  ),

  columnHelper.accessor(
    (row) => {
      if (!isKineticsMikronwoodTableEntry(row.tableEntry)) return
      return row.tableEntry.remote
    },
    {
      id: 'remote',
      header: 'Remote',
      cell: ProcessPageEditableCell
    }
  ),

  columnHelper.accessor(
    (row) => {
      if (!isKineticsMikronwoodTableEntry(row.tableEntry)) return
      return row.tableEntry.channel
    },
    {
      id: 'channel',
      header: 'Channel',
      cell: ProcessPageEditableCell
    }
  ),

  columnHelper.accessor(
    (row) => {
      if (!isKineticsMikronwoodTableEntry(row.tableEntry)) return
      return row.tableEntry.price
    },
    {
      id: 'price',
      header: 'Price'
    }
  )
])
