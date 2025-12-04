// Form
import * as yup from "yup"

export const validationSchema = yup.object().shape({
  customer_name: yup.string().label("Name").required(),
  handphone: yup.string().label("Mobile").required(),
  email: yup.string().label("Email").defined().email("Email must be a valid email address"),
  country_id: yup.string().label("Country").required(),
  province_id: yup.string().label("Province").defined(),
  address: yup.string().label("Address").defined(),
  location_id: yup.string().label("Location").defined()
})

export type FormType = yup.InferType<typeof validationSchema>