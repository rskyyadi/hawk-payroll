// React
import { useEffect, useState } from "react"

// Third-Party Libraries
import moment from "moment"

// Types
import type { SuccessFetch } from "@/types"

// Utils
import { useApi } from "@/utils"

// Types
export interface DataType {
  location: { location_name: string }
  sales_person?: { employee_name: string }
  subtotal: number
  trx_code: string
  transaction_date: string
}
interface FilterType {
  end_date: string
  page: number
  start_date: string
}
interface PaginationType {
  total: number
  page: number
  size: number
  pages: number
}

export function useTransactionHistory(customer_id: number): {
  data: DataType[]
  filter: FilterType
  isLoading: boolean
  pagination: PaginationType
  setDateFilter: (type: "end_date" | "start_date", value: string) => void
  setPageFilter: (value: number) => void
} {
  // Vars
  const defaultData: DataType[] = []
  const defaultLoading: boolean = false
  const defaultPagination: PaginationType = {
    page: 0,
    pages: 0,
    size: 0,
    total: 0
  }

  // Hooks
  const api = useApi()
  const [data, setData] = useState<DataType[]>(defaultData)
  const [filter, setFilter] = useState<FilterType>({
    page: 1,
    end_date: moment().format("YYYY-MM-DD"),
    start_date: moment().startOf("months").format("YYYY-MM-DD")
  })
  const [isLoading, setLoading] = useState<boolean>(false)
  const [pagination, setPagination] =
    useState<PaginationType>(defaultPagination)

  useEffect(() => {
    setLoading(true)

    api
      .get(`/shop-record/customer/${customer_id}/sales`, {
        params: {
          ...filter,
          customer_id,
          limit: 10
        }
      })
      .then(
        (
          res: SuccessFetch<{
            payload: DataType[]
            pagination_data: PaginationType
          }>
        ) => {
          setData(res.data.payload)
          setPagination(res.data.pagination_data)
        }
      )
      .catch(() => {
        setData(defaultData)
        setPagination(defaultPagination)
      })
      .finally(() => {
        setLoading(defaultLoading)
      })

    return () => {
      setData(defaultData)
      setLoading(defaultLoading)
      setPagination(defaultPagination)
    }
  }, [filter])

  // Functions
  const setDateFilter = (
    type: "end_date" | "start_date",
    value: string
  ): void => {
    setFilter((prev) => {
      return {
        ...prev,
        [type]: value
      }
    })
  }
  const setPageFilter = (value: number): void => {
    setFilter((prev) => {
      return {
        ...prev,
        page: value
      }
    })
  }

  return { data, filter, isLoading, pagination, setDateFilter, setPageFilter }
}
