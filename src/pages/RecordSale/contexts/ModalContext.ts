// React
import { createContext } from "react"

export const ModalContext = createContext<{
  refetch: () => void
}>({
  refetch: () => {}
})