// React
import { useEffect, useState } from "react"

// Types
import type { SelectOption, SuccessFetch } from "@/types"

// Utils
import { useApi } from "@/utils"

export function useEmployee(): {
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
      "/employee/"
    ).then((res: SuccessFetch<{
      payload: {
        employee_id: number
        employee_name: string
      }[]
    }>) => {
      setData(res.data.payload.map(item => {
        return {
          label: item.employee_name,
          value: item.employee_id.toString()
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