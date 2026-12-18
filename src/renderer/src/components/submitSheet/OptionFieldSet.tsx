import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle
} from '@/components/ui/field'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { capitalise } from '@/utility/general/capitalise'
import { Blind } from '@shared/types/blind/blind.types'
import {
  FactoryDiscount,
  FactoryDiscountOption,
  FactoryDiscountWindoware
} from '@shared/types/process/Discount.types'
import {
  ProcessSheetSubmit,
  ProcessSheetSubmitOption
} from '@shared/types/process/SubmitSheet.types'

type Props = {
  submitType: ProcessSheetSubmit
  setSubmitType: React.Dispatch<React.SetStateAction<ProcessSheetSubmit>>
  factoryDiscount: FactoryDiscount
  setFactoryDiscount: React.Dispatch<React.SetStateAction<FactoryDiscount>>
  blindType: Blind
}

type ProcessSheetSubmitOptionInformation = {
  title: string
  description: string
}

const ProcessSheetSubmitOptionMap: Record<ProcessSheetSubmit, ProcessSheetSubmitOptionInformation> =
  {
    process: {
      title: 'Process',
      description: 'Create worksheet and order PDF'
    },
    install: {
      title: 'Install',
      description: 'Create install PDF'
    }
  }

function OptionFieldSet(props: Props) {
  const { submitType, setSubmitType, factoryDiscount, setFactoryDiscount, blindType } = props

  const factoryDiscountFieldSet = getFactoryDiscountFieldSet(
    blindType,
    factoryDiscount,
    setFactoryDiscount
  )

  return (
    <FieldSet>
      <FieldGroup className="space-y-8">
        <FieldSet>
          <FieldLegend variant="label" id="submit-type-label">
            Output Type
          </FieldLegend>

          <RadioGroup
            value={submitType}
            onValueChange={(value) => setSubmitType(value as ProcessSheetSubmit)}
            aria-labelledby="submit-type-label"
          >
            {ProcessSheetSubmitOption.map((option) => (
              <FieldLabel
                htmlFor={option}
                className="cursor-pointer transition-colors has-data-checked:border-primary/5 has-data-checked:bg-primary/5"
                key={`submit option ${option}`}
              >
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>{ProcessSheetSubmitOptionMap[option].title}</FieldTitle>
                    <FieldDescription>
                      {ProcessSheetSubmitOptionMap[option].description}
                    </FieldDescription>
                  </FieldContent>
                  <RadioGroupItem value={option} id={option} />
                </Field>
              </FieldLabel>
            ))}
          </RadioGroup>
        </FieldSet>
        {factoryDiscountFieldSet}
      </FieldGroup>
    </FieldSet>
  )
}

function getFactoryDiscountFieldSet(
  blindType: Blind,
  factoryDiscount: FactoryDiscount,
  setFactoryDiscount: React.Dispatch<React.SetStateAction<FactoryDiscount>>
) {
  switch (blindType) {
    case 'Kinetics 10mm Cellular Blind':
    case 'Kinetics 20mm Cellular Blind':
    case 'Kinetics Blockout Roller Blind':
    case 'Kinetics Light Filtering Roller Blind':
    case 'Kinetics Sunscreen Roller Blind':
    case 'Kinetics Mikronwood 50mm Venetian':
      return getWindowareFactoryDiscountFieldSet(factoryDiscount, setFactoryDiscount)
    default:
      return <></>
  }
}

function getWindowareFactoryDiscountFieldSet(
  factoryDiscount: FactoryDiscount,
  setFactoryDiscount: React.Dispatch<React.SetStateAction<FactoryDiscount>>
) {
  function onValueChangeHandler(newValue: FactoryDiscount | null) {
    if (newValue == null) newValue = 'none'
    setFactoryDiscount(newValue)
  }

  const options: FactoryDiscount[] = ['none', ...FactoryDiscountWindoware]

  const items = options.map((o) => ({ label: capitalise(o), value: o }))

  return (
    <>
      <FieldSeparator />
      <FieldSet>
        <FieldLegend variant="label" id="factory-discount-label">
          Windoware Discount
        </FieldLegend>
        <Field aria-labelledby="factory-discount-label">
          <Select value={factoryDiscount} onValueChange={onValueChangeHandler} items={items}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {items.map((d) => (
                <SelectItem key={`windoware-discount-${d.value}`} value={d.value}>
                  {capitalise(d.label)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </FieldSet>
    </>
  )
}

export default OptionFieldSet
