import * as yup from "yup"

export const validationSchema = yup.object().shape({
  qty: yup.number().label("Qty").required()
})

export type FormType = yup.InferType<typeof validationSchema>