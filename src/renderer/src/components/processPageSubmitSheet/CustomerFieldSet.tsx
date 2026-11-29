import { Field, FieldLabel, FieldLegend, FieldSet } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { ProcessFile } from '@shared/types/process/Process.types'

type Props = {
  file: ProcessFile
}
function CustomerFieldSet(props: Props) {
  const { file } = props
  const { customer } = file

  return (
    <FieldSet className="flex flex-col gap-8">
      <FieldLegend>Customer</FieldLegend>

      <Field>
        <FieldLabel htmlFor="customerName">Full Name</FieldLabel>
        <Input id="customerName" name="customerName" value={customer.name} />
      </Field>

      <Field>
        <FieldLabel htmlFor="customerName">Full Name</FieldLabel>
        <Input id="customerName" name="customerName" value={customer.name} />
      </Field>
    </FieldSet>
  )
}

export default CustomerFieldSet
