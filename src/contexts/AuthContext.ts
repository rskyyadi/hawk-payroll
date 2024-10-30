// React
import { createContext } from "react"

export const AuthContext = createContext<{
  permission: string[]
  resetData: () => void
  setAuthData: (
    token: string,
    permission: string[]
  ) => void
  token: string
}>({
  permission: [],
  token: "",
  resetData() {},
  setAuthData(token, permission) {
    console.log(token, permission)
  }
})