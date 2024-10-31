import { useContext } from "react"
import { AuthContext } from "@/contexts"
import toast from "react-hot-toast"

type Option = { disableAlert: boolean }

export const usePermissionRoute = () => {
  const { permission: list } = useContext(AuthContext)
  
  const checkValidity = ( permission: string, option?: Option ): boolean => {
    const isValid: boolean = Boolean(list.find((val) => val.startsWith(permission)))

    if (!isValid && !option?.disableAlert) {
      toast.error('You not have permission!')
    }

    return isValid
  }

  return {
    checkPermission: (
      permission: string,
      option?: Option
    ) => checkValidity(permission, option)
  }
}