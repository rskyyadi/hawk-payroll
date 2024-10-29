import * as yup from "yup"

export const validationSchema = yup.object().shape({
  handphone: yup.string().label("Handphone").matches(/^[0-9]*$/).required()
})

export type FormType = yup.InferType<typeof validationSchema>