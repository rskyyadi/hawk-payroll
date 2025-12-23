// React
import { useState } from "react"

// Types
import { SuccessFetch } from "@/types"

// Utils
import { useCoreApi } from "@/utils"

// Types
interface Type {
  location_name: string
}

export function useLocationDetail(): {
  data: Type | null
  refetch: (location_id: number | null) => void
} {
  // Hooks
  const api = useCoreApi()
  const [data, setData] = useState<Type | null>(null)

  const refetch = (location_id: number | null) => {
    api.get(
      `/location/${location_id}`
    ).then((res: SuccessFetch<{ payload: Type }>) => {
      setData(res.data.payload)
    }).catch(() => {
      setData(null)
    })
  }

  return { data, refetch }
}