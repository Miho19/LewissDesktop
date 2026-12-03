import CustomerFieldSet from '@/components/submitSheet/CustomerFieldSet'
import { processSheetIsError } from '@/components/submitSheet/errorCheck'
import InstructionsFieldSet from '@/components/submitSheet/InstructionsFieldSet'
import MotorAccessory from '@/components/submitSheet/MotorAccessory'
import OptionFieldSet from '@/components/submitSheet/OptionFieldSet'
import { SubmitInstallWorksheet } from '@/components/submitSheet/SubmitInstallWorksheet'
import { SubmitProcessWorksheet } from '@/components/submitSheet/SubmitProcessWorksheet'

import { Button } from '@/components/ui/button'

import { Marker, MarkerContent } from '@/components/ui/marker'
import {
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle
} from '@/components/ui/sheet'
import { Spinner } from '@/components/ui/spinner'
import { preProcessAsync } from '@/utility/process/tableEntry/shared/preProcess'

import { Blind } from '@shared/types/blind/blind.types'
import { isProcessFile, ProcessFile } from '@shared/types/process/Process.types'
import {
  ProcessSheetErrorObject,
  ProcessSheetInputBase,
  ProcessSheetInputValue,
  ProcessSheetSubmit
} from '@shared/types/process/SubmitSheet.types'
import { isProjectFile, ProjectFile } from '@shared/types/Project.types'

import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'
import { Customer } from '@shared/types/worksheet/Customer.types'

import { ChangeEvent, useRef, useState } from 'react'

type Props = {
  windowTableEntryList: WindowTableEntry[]
  closeSheet: () => void
  file: ProjectFile | ProcessFile
}

const MAX_PAGE_NUMBER = 3

function SubmitSheet(props: Props) {
  const { windowTableEntryList, closeSheet, file } = props

  const [page, setPage] = useState<number>(0)

  const [isSubmitPending, setIsSubmitPending] = useState(false)
  const isSubmitPendingRef = useRef(false)

  const blindType: Blind =
    windowTableEntryList.length === 0
      ? 'Kinetics 10mm Cellular Blind'
      : windowTableEntryList[0].blindType

  const [value, setValue] = useState<ProcessSheetInputValue>(() =>
    getInitialInputValue(blindType, file)
  )

  const [errorObject, setErrorObject] = useState<ProcessSheetErrorObject>(() =>
    getInitialErrorObject(blindType)
  )

  const [submitType, setSubmitType] = useState<ProcessSheetSubmit>('process')

  if (windowTableEntryList.length === 0) {
    return <SheetContentEmpty />
  }

  async function onSubmitHandler(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    if (isSubmitPending) return
    if (isSubmitPendingRef.current) return

    if (page !== MAX_PAGE_NUMBER) {
      setPage((prev) => prev + 1)
      return
    }

    try {
      setIsSubmitPending(true)
      isSubmitPendingRef.current = true

      if (processSheetIsError(blindType, value, setError)) return

      const preProcessedWindowTableEntryList = preProcessAsync(windowTableEntryList)

      if (submitType === 'process') {
        await SubmitProcessWorksheet(preProcessedWindowTableEntryList, value, file)
      }

      if (submitType === 'install') {
        await SubmitInstallWorksheet(preProcessedWindowTableEntryList, value, file)
      }

      // const worksheetCost = await kineticsGetWorksheetCostAsync(tableEntryList, remote, charger, smartHub)

      // if (typeof worksheetCost === 'undefined') {
      //   showToast('worksheet cost returned undefined', 'error')
      //   closeSheet()
      //   return
      // }

      // const worksheet: Worksheet = {
      //   blindType,
      //   customer,
      //   worksheetCost,
      //   tableEntryList: tableEntryList,
      //   instructions: value.instructions
      // }

      closeSheet()
    } catch (error) {
      console.error(error)
      return
    } finally {
      setIsSubmitPending(false)
      isSubmitPendingRef.current = false
    }
  }

  function onInputChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setValue((prev) => {
      return { ...prev, [event.target.name]: event.target.value }
    })

    clearError(event.target.name as keyof ProcessSheetErrorObject)
  }

  function referenceOnChange(newValue: string) {
    setValue((prev) => {
      return { ...prev, reference: newValue }
    })
    clearError('reference')
  }

  function backButtonOnClick() {
    if (page > 0) {
      setPage((prev) => prev - 1)
      return
    }

    closeSheet()
  }

  function clearError(inputName: keyof ProcessSheetErrorObject) {
    setErrorObject((prev) => {
      return {
        ...prev,
        [inputName]: {
          isError: false,
          message: ''
        }
      }
    })
  }

  function setError(inputName: keyof ProcessSheetErrorObject, message: string, pageNumber: number) {
    setErrorObject((prev) => {
      return { ...prev, [inputName]: { isError: true, message } }
    })
    setPage(pageNumber)
  }

  function onSelectChange(inputName: keyof ProcessSheetErrorObject, value: string) {
    setValue((prev) => {
      return { ...prev, [inputName]: value }
    })
  }

  return (
    <SheetContent side="right" showCloseButton={false}>
      <SheetHeader>
        <SheetTitle>
          <Marker variant="separator">
            <MarkerContent>{blindType}</MarkerContent>
          </Marker>
        </SheetTitle>
        <SheetDescription className="w-full flex justify-between items-center"></SheetDescription>
      </SheetHeader>

      <form className="flex w-full px-4" id="create-worksheet-form" onSubmit={onSubmitHandler}>
        {page === 0 && (
          <CustomerFieldSet
            onInputChange={onInputChange}
            value={value}
            referenceOnChange={referenceOnChange}
            errorObject={errorObject}
            onSelectChange={onSelectChange}
          />
        )}
        {page === 1 && <InstructionsFieldSet onInputChange={onInputChange} value={value} />}
        {page === 2 && (
          <MotorAccessory
            onInputChange={onInputChange}
            value={value}
            blindType={blindType}
            errorObject={errorObject}
          />
        )}
        {page === 3 && <OptionFieldSet submitType={submitType} setSubmitType={setSubmitType} />}
      </form>
      <SheetFooter>
        <Button
          variant={'default'}
          type="submit"
          form="create-worksheet-form"
          disabled={isSubmitPending}
          className="gap-4"
        >
          {isSubmitPending && <Spinner />}
          {page !== MAX_PAGE_NUMBER ? 'Next' : 'Process'}
        </Button>
        <Button variant={'outline'} type="button" onClick={backButtonOnClick}>
          {page !== 0 ? 'Back' : 'Cancel'}
        </Button>
      </SheetFooter>
    </SheetContent>
  )
}

function SheetContentEmpty() {
  return <SheetContent side="right" showCloseButton={false}></SheetContent>
}

function getCustomerInformation(file: ProjectFile | ProcessFile) {
  if (isProjectFile(file)) {
    const customer: Customer = {
      customerName: file.name,
      reference: file.reference,
      salesConsultant: file.salesConsultant
    }

    return customer
  }

  if (isProcessFile(file)) {
    const customer: Customer = {
      customerName: file.customer.name,
      reference: file.scheduleRef.replace('-', ''),
      salesConsultant: file.salesConsultant
    }
    return customer
  }

  throw new Error('input file is invalid format')
}

function getInitialInputValue(
  blindType: Blind,
  file: ProjectFile | ProcessFile
): ProcessSheetInputValue {
  const customer = getCustomerInformation(file)

  const base: ProcessSheetInputBase = {
    customerName: customer.customerName,
    factoryInstructions: '',
    installInstructions: '',
    reference: customer.reference,
    salesConsultant: customer.salesConsultant
  }

  switch (blindType) {
    case 'Kinetics 10mm Cellular Blind':
    case 'Kinetics 20mm Cellular Blind':
    case 'Kinetics Blockout Roller Blind':
    case 'Kinetics Light Filtering Roller Blind':
    case 'Kinetics Mikronwood 50mm Venetian':
    case 'Kinetics Sunscreen Roller Blind':
      return { blindType, ...base, remote: 0, charger: 0, smartHub: 0 }
    default:
      throw new Error(`${blindType} does not have initial state`)
  }
}

function getInitialErrorObject(blindType: Blind): ProcessSheetErrorObject {
  const base = {
    blindType: { isError: false, message: '' },
    customerName: { isError: false, message: '' },
    factoryInstructions: { isError: false, message: '' },
    installInstructions: { isError: false, message: '' },
    reference: { isError: false, message: '' },
    salesConsultant: { isError: false, message: '' }
  }

  switch (blindType) {
    case 'Kinetics 10mm Cellular Blind':
    case 'Kinetics 20mm Cellular Blind':
    case 'Kinetics Blockout Roller Blind':
    case 'Kinetics Light Filtering Roller Blind':
    case 'Kinetics Mikronwood 50mm Venetian':
    case 'Kinetics Sunscreen Roller Blind':
      return {
        ...base,
        remote: { isError: false, message: '' },
        charger: { isError: false, message: '' },
        smartHub: { isError: false, message: '' }
      }
    default:
      throw new Error(`${blindType} does not have initial state`)
  }
}

export default SubmitSheet

// const uploadWorksheetResponse = await uploadWorksheet(worksheet, file)

// if (!uploadWorksheetResponse.ok) {
//   showToast(uploadWorksheetResponse.error, 'error')
//   closeSheet()
//   return
// }

// const pdfResponse = await createWorksheetPDF(worksheet)

// const pdfToSharePointResponse = await uploadWorksheetPDFToSharePoint(worksheet, pdfResponse)
// if (!pdfToSharePointResponse.ok) {
//   showToast(pdfToSharePointResponse.error, 'error')
//   closeSheet()
//   return
// }

// const writeToOrderResponse = await uploadWorksheetPDFToOrder(worksheet, pdfResponse)
// if (!writeToOrderResponse.ok) {
//   showToast(writeToOrderResponse.error, 'error')
//   closeSheet()
//   return
// }

// const writeToPendingResponse = await uploadWorksheetPDFToPending(worksheet, pdfResponse)
// if (!writeToPendingResponse.ok) {
//   showToast(writeToPendingResponse.error, 'error')
//   closeSheet()
//   return
// }

// await openWorksheetPDF(worksheet, pdfResponse)
// showToast('PDF created', 'success')

// closeSheet()
