// Form
import { Controller, useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"

// Icons
import { FaBarcode } from "react-icons/fa6"

// Third-Party Libraries
import toast from "react-hot-toast"
import { NumericFormat } from "react-number-format"

// Utils
// import { useApi } from "@/utils"
import { type FormType, validationSchema } from "./utils"
// import { ErrorFetch, SuccessFetch } from "@/types"

export function ProductForm(params: {
  isDisabled: boolean
}): JSX.Element {
  // Hooks
  // const api = useApi()

  // Form
  const defaultValues: FormType = {
    product_barcode: "",
    name: "",
    qty: 1
  }
  const { control, handleSubmit } = useForm<FormType>({
    defaultValues,
    resolver: yupResolver(validationSchema)
  })
  const onSubmit = (value: FormType): Promise<void> => {
    return new Promise<void>((resolve) => {
      if (!value.product_barcode) {
        toast.error("Barcode field is empty")
        return resolve()
      }

      // toast.promise(
      //   api.post(
      //     "/product/sohbycode",
      //     { product_barcode: value.product_barcode }
      //   ),
      //   {
      //     loading: "Loading...",
      //     error: (err: ErrorFetch<{ message?: string }>) => err.response.data.message ?? err.response.message,
      //     success: (res: SuccessFetch<{
      //       message: string
      //       payload: {
      //         product_barcode: string
      //         product_name: string
      //         selling_distributor_price?: number
      //         selling_factory_price?: number
      //         selling_online_price?: number
      //         selling_price_retail?: number
      //         selling_special_arrangement_price?: number
      //         selling_wholesales_price?: number
      //       }
      //     }>)
      //   }
      // )
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className="join gap-1">
        <button className="btn btn-sm join-item">
          <FaBarcode size={24} />
        </button>

        <Controller
          name="product_barcode"
          control={control}
          render={({ field }) => (
            <input
              {...field}
              placeholder="Item Code"
              className="input input-sm join-item"
              disabled={params.isDisabled}
            />
          )}
        />

        <input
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
        >
          SUBMIT
        </button>
      </section>
    </form>
  )
}