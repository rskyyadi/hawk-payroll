import * as yup from "yup"

export const validationSchema = yup.object().shape({
  username: yup.string().label("Username").required(),
  password: yup.string().label("Password").required()
})

export type FormType = yup.InferType<typeof validationSchema>