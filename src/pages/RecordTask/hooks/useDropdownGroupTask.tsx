/* eslint-disable react-hooks/exhaustive-deps */
import type { SelectOption, SuccessFetch } from "@/types"
import { useApi } from "@/utils"
import { useEffect, useState } from "react"

export type ListGroupTask = {
  mr_group_task_id: number
  mr_group_task_code: string
  mr_group_task_name: string
  is_deleted: boolean
  description?: string
}

export const useDropdownGroupTask = () => {
  const api = useApi()
  const [data, setData] = useState<SelectOption[]>([])
  const [isLoading, setLoading] = useState(true)

  useEffect(() => {
    api
      .get("/group-task/")
      .then((res: SuccessFetch<{ payload: ListGroupTask[] }>) => {
        setData(
          res.data.payload.map((item) => {
            return {
              label: item.mr_group_task_name,
              value: item.mr_group_task_id.toString()
            }
          })
        )
      })
      .catch(() => setData([]))
      .finally(() => setLoading(false))

    return () => {
      setData([])
      setLoading(true)
    }
  }, [])

  return { data, isLoading }
}
