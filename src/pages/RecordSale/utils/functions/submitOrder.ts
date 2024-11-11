// Third-Party Libraries
import toast from "react-hot-toast"

// Types
import type { AxiosInstance } from "axios"
import type { ErrorFetch, SuccessFetch } from "@/types"
import type { SubmitType } from "../../components/Payment/types"

export function submitOrder(
  api: AxiosInstance,
  values: SubmitType
): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    toast.promise(
      api.post(
        "/invoice/shop",
        values
      ),
      {
        loading: "Loading...",
        error: (err: ErrorFetch<{ message: string }>) => err.response.data.message,
        success: (res: SuccessFetch<{ message: string }>) => res.data.message
      }
    ).then(() => {
      resolve()
    }).catch(() => {
      reject()
    })
  })
}