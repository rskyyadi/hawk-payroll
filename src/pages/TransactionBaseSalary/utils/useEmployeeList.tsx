/* eslint-disable react-hooks/exhaustive-deps */

import { useEffect, useState } from "react"
import { SuccessFetch } from "@/types"
import { useApi } from "@/utils"
import { EmployeeBaseSalaryList } from "../types/EmployeeTypes"
import { PaginationData, PaginationState } from "@/components/navigations/PaginationData";

type Response = {
  payload: {
    items:EmployeeBaseSalaryList[]
    pagination_data: PaginationData
  };
};

export function useEmployeeList(pagination: PaginationState) {
  const api = useApi()
  const [data, setData] = useState<EmployeeBaseSalaryList[]>([])
  const [paginationData, setPaginationData] = useState<Partial<PaginationData>>({});
  const [isLoading, setLoading] = useState(false)

  const fetchData = () => {
    setLoading(true)

    api.get("employee/all",{
      params: {
        page: pagination.page,
        limit: pagination.limit,
        keyword: pagination.keyword,
      },
    })
    .then((res: SuccessFetch<Response>) => {
      setData(res.data.payload.items ?? []);
      setPaginationData(res.data.payload.pagination_data);
    })
    .catch(() => {
      setData([]);
      setPaginationData({});
    })
    .finally(() => setLoading(false));
  }

  const refetch = () => fetchData()

  useEffect(() => {
    fetchData()

    return () => {
      setData([])
      setLoading(false)
    }
  }, [pagination.page, pagination.limit, pagination.keyword])

  return {
    data,
    isLoading,
    refetch,
    pagination_data: paginationData,
    dropdown: data.map((item) => ({
      value: item.employee_id.toString(),
      label: item.employee_name,
    }))
  }
}
