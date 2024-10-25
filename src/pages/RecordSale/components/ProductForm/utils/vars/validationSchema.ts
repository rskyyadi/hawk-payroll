import * as yup from "yup"

export const validationSchema = yup.object().shape({
  product_barcode: yup.string().defined(),
  name: yup.string().defined(),
  qty: yup.number().label("Qty").required()
})

export type FormType = yup.InferType<typeof validationSchema>