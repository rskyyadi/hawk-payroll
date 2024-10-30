// React
import { useContext } from "react"

// Components
import { ActionButton, NumberInput } from "@/components"

// Contexts
import { DetailContext } from "../../contexts"

// Form
import { Controller, useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"

// Utils
import { convertNumber, useToggle } from "@/utils"
import { getTotal } from "../../utils"
import { type FormType, validationSchema } from "./utils"

export function ProductDetail(): JSX.Element {
  // Hooks
  const { data, index, onDelete } = useContext(DetailContext)
  const { isActive, toggle } = useToggle(false)
  
  // Vars
  const total = getTotal(data.selling_price_retail, data.qty, data.discount_value, data.tax_rate)

  if (isActive) {
    return <FormSection toggle={toggle} />
  }

  return (
    <tr>
      <td className="text-center">{index}</td>
      <td>{data.product_barcode}</td>
      <td>{data.product_name}</td>
      <td className="text-right">{convertNumber(data.qty).intoNormalAmount}</td>
      <td>{data.unit_sell_measure_name}</td>
      <td className="text-right">{convertNumber(data.selling_price_retail).intoCurrency}</td>
      <td className="text-right">{convertNumber(data.discount_value).intoNormalAmount}%</td>
      <td className="text-right">{convertNumber(data.tax_rate).intoNormalAmount}%</td>
      <td className="text-right">{convertNumber(total).intoCurrency}</td>

      <td>
        <section className="flex justify-center">
          <ActionButton.Update onClick={toggle} />
          <ActionButton.Delete onClick={onDelete} />
        </section>
      </td>
    </tr>
  )
}

function FormSection(params: { toggle: () => void }): JSX.Element {
  // Hooks
  const { data, index, onUpdate } = useContext(DetailContext)

  // Vars
  const total = getTotal(data.selling_price_retail, data.qty, data.discount_value, data.tax_rate)

  // Form
  const defaultValues: FormType = {
    qty: data.qty
  }
  const { control, handleSubmit } = useForm<FormType>({
    defaultValues,
    resolver: yupResolver(validationSchema)
  })
  const onSubmit = (value: FormType) => {
    onUpdate({
      ...data,
      qty: value.qty
    })

    params.toggle()
  }

  return (
    <Controller
      name="qty"
      control={control}
      render={({ field, fieldState }) => (
        <tr>
          <td className="text-center">{index}</td>
          <td>{data.product_barcode}</td>
          <td>{data.product_name}</td>

          <td className="text-right">
            <NumberInput
              error={fieldState.error?.message}
              value={field.value}
              ref={field.ref}
              onValueChange={res => field.onChange(res.floatValue ?? 0)}
            />
          </td>

          <td>{data.unit_sell_measure_name}</td>
          <td className="text-right">{convertNumber(data.selling_price_retail).intoCurrency}</td>
          <td className="text-right">{convertNumber(data.discount_value).intoNormalAmount}%</td>
          <td>{data.tax_name} ({convertNumber(data.tax_rate).intoNormalAmount}%)</td>
          <td className="text-right">{convertNumber(total).intoCurrency}</td>

          <td>
            <section className="flex justify-center">
              <ActionButton.Check onClick={handleSubmit(onSubmit)} />
              <ActionButton.Close onClick={params.toggle} />
            </section>
          </td>
        </tr>
      )}
    />
  )
}