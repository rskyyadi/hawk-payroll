// Form
import * as yup from "yup"

export const validationSchema = yup.object().shape({
  customer_name: yup.string().label("Name").required(),
  handphone: yup.string().label("Mobile").required(),
  country_id: yup.string().label("Country").required(),
  address: yup.string().label("Address").defined()
})

export type FormType = yup.InferType<typeof validationSchema>