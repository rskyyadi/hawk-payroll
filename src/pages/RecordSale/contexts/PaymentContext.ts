// React
import { createContext } from "react"

// Types
import type { CustomerType } from "../types"

export const PaymentContext = createContext<{
  code: string
  customer: null | CustomerType
  onSuccess: () => void
}>({
  code: "",
  customer: null,
  onSuccess() {}
})