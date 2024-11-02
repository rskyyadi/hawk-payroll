// React
import { useContext } from "react"

// Contexts
import { DomainContext } from "@/contexts"
import { PaymentContext } from "../../contexts"

// Form
import { Controller, useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"

// Icons
import { FaBarcode } from "react-icons/fa6"

// Third-Party Libraries
import toast from "react-hot-toast"
import { NumericFormat } from "react-number-format"

// Types
import type { ErrorFetch, SuccessFetch } from "@/types"
import type { ProductDetailType, Type } from "../../types"

// Utils
import { useApi } from "@/utils"
import { type FormType, validationSchema, getPriceByLevel } from "./utils"

// Types
interface FetchType extends Type {
  discount_value?: number
  selling_distributor_price?: number
  selling_factory_price?: number
  selling_online_price?: number
  selling_price_retail?: number
  selling_special_arrangement_price?: number
  selling_wholesales_price?: number
}

export function ProductForm(params: {
  isDisabled?: boolean
  onSuccess: (value: ProductDetailType) => void
}): JSX.Element {
  // Hooks
  const api = useApi()
  const domain = useContext(DomainContext)
  const { customer } = useContext(PaymentContext)

  // Form
  const defaultValues: FormType = {
    product_barcode: "",
    name: "",
    qty: 1
  }
  const { control, formState, handleSubmit, reset } = useForm<FormType>({
    defaultValues,
    resolver: yupResolver(validationSchema)
  })
  const onSubmit = (value: FormType): Promise<void> => {
    return new Promise<void>((resolve) => {
      if (!value.product_barcode) {
        toast.error("Barcode field is empty")
        return resolve()
      }

      toast.promise(
        api.post(
          "/product/sohbycode",
          { product_barcode: value.product_barcode }
        ),
        {
          loading: "Loading...",
          error: (err: ErrorFetch<{ message?: string }>) => err.response.data.message ?? err.response.message,
          success: (res: SuccessFetch<{
            message: string
            payload: FetchType
          }>) => {
            return res.data.message
          }
        }
      ).then(res => {
        // Vars
        const payload = res.data.payload

        reset()
        params.onSuccess({
          ...payload,
          sku: domain?.setting.barcode_type === 2 ? value.product_barcode : "",
          discount_value: payload.discount_value ?? 0,
          price: (payload[getPriceByLevel(customer?.price_level_name ?? "")] ?? 0) * payload.quantity_unit_sell_convention,
          qty: value.qty
        })
      }).catch(() => {
      }).finally(() => {
        resolve()
      })
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className="join gap-1">
        <button
          type="button"
          className="btn btn-sm join-item"
        >
          <FaBarcode size={24} />
        </button>

        <Controller
          name="product_barcode"
          control={control}
          render={({ field }) => (
            <input
              {...field}
              autoComplete="off"
              placeholder="Item Code"
              className="input input-sm join-item"
              disabled={params.isDisabled}
            />
          )}
        />

        <input
          autoComplete="off"
          placeholder="Description"
          className="input input-sm join-item"
          disabled={params.isDisabled}
        />

        <Controller
          name="qty"
          control={control}
          render={({ field }) => (
            <NumericFormat
              thousandSeparator
              autoComplete="off"
              placeholder="Qty"
              className="input input-sm join-item"
              disabled={params.isDisabled}
              value={field.value}
              getInputRef={field.ref}
              onValueChange={(res) => field.onChange(res.floatValue ?? 0)}
            />
          )}
        />

        <button
          type="submit"
          className="btn btn-primary btn-sm join-item"
          disabled={formState.isSubmitting || params.isDisabled}
        >
          SUBMIT
        </button>
      </section>
    </form>
  )
}