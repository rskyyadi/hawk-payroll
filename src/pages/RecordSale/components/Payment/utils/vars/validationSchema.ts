import * as yup from "yup"

export const validationSchema = yup.object().shape({
  card_name: yup.string().label("Card Name").required(),
  name_on_card: yup.string().label("Name on Card").required(),
  card_number: yup.string().label("Acc / Card Number").required(),
  autorisation_code: yup.string().label("Authorization Code").required(),
  note: yup.string().defined()
})

export type PaymentDetailType = yup.InferType<typeof validationSchema>