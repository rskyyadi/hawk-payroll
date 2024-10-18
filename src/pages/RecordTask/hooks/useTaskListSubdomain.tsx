/* eslint-disable react-hooks/exhaustive-deps */
import { SuccessFetch } from "@/types"
import { getBasenamePath, useApi } from "@/utils"
import { useEffect, useState } from "react"
import { TaskList } from "../types/TaskList"
import { PaginationData } from "@/components/navigations/PaginationData"

type Response = {
  payload: TaskList[]
  pagination_data: Pick<PaginationData, "total" | "page" | "size" | "pages">
}

export function useTaskListSubdomain() {
  const api = useApi()
  const basename = getBasenamePath()
  const [data, setData] = useState<TaskList[]>([])
  const [paging, setPaging] = useState<Response["pagination_data"]>({
    total: 0,
    page: 1,
    size: 10,
    pages: 1
  })
  const [isLoading, setLoading] = useState(false)

  const fetchData = () => {
    setLoading(true)

    const payload = {
      page: paging?.page ?? 1,
      limit: 10
    }

    api
      .get(`/task/subdomain/${basename.companyName}`, { params: payload })
      .then((res: SuccessFetch<Response>) => {
        const data = res.data.payload ?? []
        const paging = res.data.pagination_data

        setData(prev => [...prev, ...data])
        setPaging(paging)
      })
      .catch(() => setData([]))
      .finally(() => setLoading(false))
  }

  const refetch = () => fetchData()

  const fetchNextPage = () => {
    if (!paging) return

    if (paging?.page < paging?.pages) {
      setPaging((prev) => ({ ...prev!, page: (prev?.page ?? 1) + 1 }))
    }
  }

  useEffect(() => {
    fetchData()

    return () => {
      setLoading(false)
    }
  }, [basename.companyName, paging?.page])

  return {
    data,
    paging,
    isLoading,
    refetch,
    fetchNextPage
  }
}
