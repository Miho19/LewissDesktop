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
  ProcessSheetFactoryDiscount,
  ProcessSheetFactoryDiscountOption,
  ProcessSheetFactoryDiscountWindowareOption,
  ProcessSheetSubmit,
  ProcessSheetSubmitOption
} from '@shared/types/process/SubmitSheet.types'

type Props = {
  submitType: ProcessSheetSubmit
  setSubmitType: React.Dispatch<React.SetStateAction<ProcessSheetSubmit>>
  factoryDiscount: ProcessSheetFactoryDiscount
  setFactoryDiscount: React.Dispatch<React.SetStateAction<ProcessSheetFactoryDiscount>>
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
  factoryDiscount: ProcessSheetFactoryDiscount,
  setFactoryDiscount: React.Dispatch<React.SetStateAction<ProcessSheetFactoryDiscount>>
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
  factoryDiscount: ProcessSheetFactoryDiscount,
  setFactoryDiscount: React.Dispatch<React.SetStateAction<ProcessSheetFactoryDiscount>>
) {
  function onValueChangeHandler(newValue: ProcessSheetFactoryDiscount | null) {
    if (newValue == null) newValue = 'none'
    setFactoryDiscount(newValue)
  }

  const options = ProcessSheetFactoryDiscountWindowareOption.map((d) => capitalise(d))
  options.unshift('None')

  return (
    <>
      <FieldSeparator />
      <FieldSet>
        <FieldLegend variant="label" id="factory-discount-label">
          Windoware Discount
        </FieldLegend>
        <Field aria-labelledby="factory-discount-label">
          <Select value={factoryDiscount} onValueChange={onValueChangeHandler}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {options.map((d) => (
                <SelectItem key={`windoware-discount-${d}`} value={d}>
                  {capitalise(d)}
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
