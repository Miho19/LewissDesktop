import { getProcessPageTableColumnDef } from '@/components/processPageForm/columnDef/getProcessPageTableColumnDef'
import { ProcessTableRefHandler } from '@/components/processPageForm/ProcessPageForm'
import { ProcessPageTableFeatures } from '@/components/processPageForm/ProcessPageTableUtility'
import { Button } from '@/components/ui/button'
import { Marker, MarkerContent } from '@/components/ui/marker'
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import { updateWindowTableEntryData } from '@/components/windowTable/utility/updateData/updateWindowTableEntryData'
import { updateWindowTableEntryCost } from '@/components/windowTable/utility/updatePrice/updateWindowTableEntryCost'
import { getProcessFileWindowTableEntryListAsync } from '@/utility/process/windowTableEntry/getProcessFileWindowTableEntryList'
import { Blind } from '@shared/types/blind/blind.types'
import { Line, ProcessFile } from '@shared/types/process/Process.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'
import { useSuspenseQuery } from '@tanstack/react-query'
import { ReactTable, useTable } from '@tanstack/react-table'
import { useImperativeHandle, useState } from 'react'

type Props = {
  blindType: Blind
  lineList: Line[]
  file: ProcessFile
  ref?: React.Ref<ProcessTableRefHandler>
}

function ProcessPageTable(props: Props) {
  const { blindType, lineList, file, ref } = props

  const {
    data: initialTableData,
    error,
    isFetching
  } = useSuspenseQuery<WindowTableEntry[]>({
    queryKey: ['process file window table entry list', blindType, file.scheduleRef],
    queryFn: async () => await getProcessFileWindowTableEntryListAsync(blindType, lineList, file)
  })

  const [data, setData] = useState<WindowTableEntry[]>(initialTableData)

  useImperativeHandle(ref, () => ({
    getData() {
      return data
    }
  }))

  async function updateData(rowIndex: number, columnId: string, value: unknown) {
    try {
      const prevData = data.find((_, index) => index === rowIndex)

      if (typeof prevData === 'undefined') return

      const updatedData = updateWindowTableEntryData(prevData, columnId, value)

      const priceUpdatedWindowTableEntry = await updateWindowTableEntryCost(updatedData, file)

      setData((prev) => {
        return prev.map((row, index) => {
          if (index !== rowIndex) return row
          return priceUpdatedWindowTableEntry
        })
      })
    } catch (error) {
      if (error instanceof Error) console.error(error.message)
    }
  }

  const table = useTable({
    features: ProcessPageTableFeatures,
    columns: getProcessPageTableColumnDef(blindType),
    data: data,
    columnResizeMode: 'onChange',
    defaultColumn: {
      size: 150,
      minSize: 50,
      maxSize: 350
    },
    meta: {
      updateData
    }
  })

  if (error && !isFetching) {
    throw error
  }

  const headerList = getTableHeader(table)
  const bodyList = getTableBody(table)

  return (
    <div className="flex flex-col w-full gap-8">
      <div className="flex w-full justify-between">
        <Marker variant={'separator'}>
          <MarkerContent>{blindType}</MarkerContent>
        </Marker>
      </div>
      <ScrollArea className="rounded-md border min-h-0">
        <Table nowrapper className="table-auto" style={{ width: table.getCenterTotalSize() }}>
          <TableHeader className="sticky top-0 z-10 bg-background shadow-xs">
            {headerList}
          </TableHeader>
          <TableBody>{bodyList}</TableBody>
        </Table>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>

      <div className="flex w-full justify-end">
        <Button
          type="submit"
          variant="default"
          className="group cursor-pointer transition-all duration-200 hover:bg-primary/90 hover:shadow-md active:scale-[0.98]"
        >
          Submit
        </Button>
      </div>
    </div>
  )
}

function getTableBody(table: ReactTable<typeof ProcessPageTableFeatures, WindowTableEntry>) {
  if (table.getRowModel().rows.length === 0)
    return (
      <TableRow>
        <TableCell colSpan={table.getAllColumns().length} className="text-center">
          No windows
        </TableCell>
      </TableRow>
    )

  const bodyList = table.getRowModel().rows.map((row) => {
    return (
      <TableRow
        key={row.id}

        className="cursor-pointer hover:bg-muted/50 transition-colors"
      >
        {row.getAllCells().map((cell) => {
          return (
            <TableCell key={cell.id} style={{ width: cell.column.getSize() }}>
              <table.FlexRender cell={cell} />
            </TableCell>
          )
        })}
      </TableRow>
    )
  })

  return bodyList
}

function getTableHeader(table: ReactTable<typeof ProcessPageTableFeatures, WindowTableEntry>) {
  const headerList = table.getHeaderGroups().map((headerGroup) => {
    return (
      <TableRow key={headerGroup.id}>
        {headerGroup.headers.map((header) => {
          return (
            <TableHead
              key={header.id}
              style={{ width: header.getSize() }}
              className="relative group"
            >
              {header.isPlaceholder ? null : <table.FlexRender header={header} />}
              <div
                onMouseDown={header.getResizeHandler()}
                onTouchStart={header.getResizeHandler()}
                className={`absolute right-0 top-0 h-full w-1 cursor-col-resize bg-border select-none touch-none opacity-0 group-hover:opacity-100 transition-opacity ${
                  header.column.getIsResizing() ? 'bg-primary opacity-100 w-1.5' : ''
                }`}
              ></div>
            </TableHead>
          )
        })}
      </TableRow>
    )
  })

  return headerList
}

export default ProcessPageTable
