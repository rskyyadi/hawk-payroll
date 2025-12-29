/* eslint-disable react-hooks/exhaustive-deps */

import { useEffect, useState } from "react"
import { SuccessFetch } from "@/types"
import { useCoreApi } from "@/utils"
import { PayrollResponsePayload } from "../types/PaymentSalaryTypes"

type Response = {
  payload: PayrollResponsePayload
}

export function useGetSalaryList(payroll_create_salary_id:string) {
  const api = useCoreApi()
  const defaultPayload: PayrollResponsePayload = {
    columns: {
      income: [],
      deduction: [],
    },
    rows: [],
  };
  const [data, setData] = useState<PayrollResponsePayload>(defaultPayload)
  const [isLoading, setLoading] = useState(false)

  const params={
    payroll_create_salary_id: payroll_create_salary_id
}

  const fetchData = () => {
    setLoading(true)

    api
        .get("/payroll-transaction-create-salary/get_data_create_salary",{params})
      .then((res: SuccessFetch<Response>) => {
        const data = res.data.payload
        setData(data)
      })
      .catch(() => setData(defaultPayload))
      .finally(() => setLoading(false))
  }

  const refetch = () => fetchData()

  useEffect(() => {
    fetchData()

    return () => {
      setData(defaultPayload)
      setLoading(false)
    }
  }, [])

  return {
    data,
    isLoading,
    refetch,
  }
}
