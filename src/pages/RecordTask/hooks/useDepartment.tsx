/* eslint-disable react-hooks/exhaustive-deps */
import { SuccessFetch } from "@/types"
import { SelectOption } from "@/types/SelectOption"
import { useApi } from "@/utils"
import { useEffect, useState } from "react"

export function useDepartement() {
  const api = useApi()
  const [dataDepartement, setData] = useState<SelectOption[]>([])
  const [isLoadingDepartement, setLoading] = useState(false)

  const refetch = () => {
    setLoading(true)

    api
      .get("/department/")
      .then(
        (
          res: SuccessFetch<{
            payload: {
              department_id: number
              department_name: string
            }[]
          }>
        ) => {
          setData(
            res.data.payload.map((item) => {
              return {
                label: item.department_name,
                value: item.department_id.toString()
              }
            })
          )
        }
      )
      .catch(() => setData([]))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    setLoading(true)

    api
      .get("/department/")
      .then(
        (
          res: SuccessFetch<{
            payload: {
              department_id: number
              department_name: string
            }[]
          }>
        ) => {
          setData(
            res.data.payload.map((item) => {
              return {
                label: item.department_name,
                value: item.department_id.toString()
              }
            })
          )
        }
      )
      .catch(() => setData([]))
      .finally(() => setLoading(false))
  }, [])

  return { dataDepartement, isLoadingDepartement, refetch }
}
