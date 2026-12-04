import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import useStaffList from '@/hook/useStaffList'
import { capitalise } from '@/utility/general/capitalise'
import {
  ProcessSheetErrorObject,
  ProcessSheetInputValue
} from '@shared/types/process/SubmitSheet.types'
import { ChangeEvent } from 'react'
import { toast } from 'sonner'

type Props = {
  value: ProcessSheetInputValue
  onInputChange: (event: ChangeEvent<HTMLInputElement>) => void
  referenceOnChange: (inputName: keyof ProcessSheetErrorObject, newValue: string) => void
  errorObject: ProcessSheetErrorObject
  onSelectChange: (inputName: keyof ProcessSheetErrorObject, value: string) => void
}

function CustomerFieldSet(props: Props) {
  const { value, onInputChange, referenceOnChange, errorObject, onSelectChange } = props

  const {
    data: staffList,
    isPending: isPendingStaffList,
    isLoading: isLoadingStaffList,
    isError: isErrorStaffList,
    error: errorStafflist
  } = useStaffList()

  if (isPendingStaffList || isLoadingStaffList) return <ConsultantListSkeleton />

  if (isErrorStaffList) {
    toast.error('Customer Field Set', {
      id: 'customer-field-set',
      description: (
        <>
          <p>{errorStafflist.name}</p>
          <p>{errorStafflist.message}</p>
        </>
      )
    })

    return <div className="w-full"></div>
  }

  const filteredStaff = staffList.consultants.filter((consultant) =>
    consultant.functions.includes('Consultant')
  )

  return (
    <FieldSet className="w-full">
      <FieldLegend>Customer</FieldLegend>

      <Field data-invalid={!!errorObject.customerName.isError}>
        <FieldLabel htmlFor="customerName">Full Name</FieldLabel>
        <Input
          id="customerName"
          name="customerName"
          onChange={onInputChange}
          value={value.customerName}
          aria-invalid={!!errorObject.customerName.isError}
        />
        {errorObject.customerName.isError && (
          <FieldError>{errorObject.customerName.message}</FieldError>
        )}
      </Field>

      <Field data-invalid={!!errorObject.customerNumber.isError}>
        <FieldLabel htmlFor="customerNumber">Customer Number</FieldLabel>
        <InputOTP
          id="customerNumber"
          name="customerNumber"
          maxLength={6}
          value={value.customerNumber}
          onChange={(newValue) => referenceOnChange('customerNumber', newValue)}
        >
          <InputOTPGroup>
            {[...Array(6)].map((_, index) => (
              <InputOTPSlot
                index={index}
                aria-invalid={!!errorObject.customerNumber.isError}
                key={index}
              />
            ))}
          </InputOTPGroup>
        </InputOTP>

        {errorObject.customerNumber.isError && (
          <FieldError>{errorObject.customerNumber.message}</FieldError>
        )}
      </Field>

      <Field data-invalid={!!errorObject.invoiceNumber.isError}>
        <FieldLabel htmlFor="invoiceNumber">Invoice Number</FieldLabel>
        <InputOTP
          id="invoiceNumber"
          name="invoiceNumber"
          maxLength={5}
          value={value.invoiceNumber}
          onChange={(newValue) => referenceOnChange('invoiceNumber', newValue)}
        >
          <InputOTPGroup>
            {[...Array(5)].map((_, index) => (
              <InputOTPSlot
                index={index}
                aria-invalid={!!errorObject.invoiceNumber.isError}
                key={index}
              />
            ))}
          </InputOTPGroup>
        </InputOTP>

        {errorObject.invoiceNumber.isError && (
          <FieldError>{errorObject.invoiceNumber.message}</FieldError>
        )}
      </Field>

      <Field data-invalid={!!errorObject.salesConsultant.isError}>
        <FieldLabel htmlFor="salesConsultant">Sales Consultant</FieldLabel>

        <Select
          onValueChange={(value) => onSelectChange('salesConsultant', value ?? 'Terry Donald')}

          value={value.salesConsultant}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            <SelectGroup>
              {filteredStaff.map((consultant) => (
                <SelectItem value={consultant.name} key={consultant.name}>
                  {capitalise(consultant.name)}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        {errorObject.salesConsultant.isError && (
          <FieldError>{errorObject.salesConsultant.message}</FieldError>
        )}
      </Field>
    </FieldSet>
  )
}

function ConsultantListSkeleton() {
  return (
    <div className="w-full flex flex-col p-6 gap-2">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
    </div>
  )
}

export default CustomerFieldSet
