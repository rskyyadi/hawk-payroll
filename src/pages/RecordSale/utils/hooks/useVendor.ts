// React
import { useEffect, useState } from "react"

// Types
import type { SelectOption, SuccessFetch } from "@/types"

// Utils
import { useApi } from "@/utils"

export function useVendor(vendor_category_name: "Guide" | "Driver"): {
  data: SelectOption[]
  isLoading: boolean
  refetch: () => void
} {
  // Hooks
  const api = useApi()
  const [data, setData] = useState<SelectOption[]>([])
  const [isLoading, setLoading] = useState<boolean>(false)

  useEffect(() => {
    refetch()

    return () => {
      setData([])
      setLoading(false)
    }
  }, [])

  // Functions
  const refetch = () => {
    setLoading(true)

    api.get(
      "/vendor/",
      { params: { vendor_category_name } }
    ).then((res: SuccessFetch<{
      payload: {
        vendor_id: number
        vendor_name: string
      }[]
    }>) => {
      setData(res.data.payload.map(item => {
        return {
          label: item.vendor_name,
          value: item.vendor_id.toString()
        }
      }))
    }).catch(() => {
      setData([])
    }).finally(() => {
      setLoading(false)
    })
  }

  return { data, isLoading, refetch }
}