// Third-Party Libraries
import toast from "react-hot-toast"
import { AxiosInstance } from "axios"

// Types
import type { ErrorFetch, SuccessFetch } from "@/types"

export function checkStock(
  api: AxiosInstance,
  product_id: number,
  qty: number,
  location_id: number
): Promise<void> {
  return new Promise<void>((resolve) => {
    toast.promise(
      api.post(
        "/product/checksoh",
        { product_id, qty, location_id }
      ),
      {
        loading: "Checking Stock...",
        success: (res: SuccessFetch<{ message: string }>) => res.data.message,
        error: (err: ErrorFetch<{ message: string }>) => err.response.data.message,
      }
    ).then(() => resolve())
  })
}