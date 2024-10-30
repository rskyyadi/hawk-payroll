// Types
import type { PaymentDetailType } from "../utils"

interface Type extends PaymentDetailType {
  amount: number
  label: string
  trx: number
}

export interface PaymentFormType {
  card: Type[]
  totalPaid: number
}