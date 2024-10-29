// React
import { createContext } from "react"

// Types
import type { PaymentDetailType } from "./utils"

export const Context = createContext<{
  index: number
  onSuccess: (value: PaymentDetailType) => void
}>({
  index: 0,
  onSuccess(_value) {},
})