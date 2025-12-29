//master salary

import { useEffect, useState } from "react"
import { useCoreApi } from "@/utils"
import { SuccessFetch } from "@/types"
import { MasterSalaryType } from "../types/PaymentSalaryTypes"


interface DataType{
  payload: MasterSalaryType[]
}

export function useMasterSalary() {

   // Vars
   const defaultValue = {
    payload: [],
  }

  const api = useCoreApi()
  const [data, setData] = useState<DataType>(defaultValue)
  const [isLoading, setLoading] = useState(true)

  
  const fetchUrl = () => {
      return api.get("/payroll-transaction-create-salary/master")
  }

  const fetchData = () => {
    setLoading(true)

    fetchUrl()
      .then((res: SuccessFetch<DataType>) => {
      setData(res.data)
    })
    .catch(() => {
      setData(defaultValue)
    }).finally(() => {
      setLoading(false)
    })
  }

  const refetch = () => fetchData()

  useEffect(() => {
    fetchData()

    return () => {
      setData(defaultValue)
      setLoading(true)
    }

    // eslint-disable-next-line
  }, [])

  return { 
    data,
    isLoading, 
    dropdown: data.payload?.map((item) => ({
        ...item,
        label: `${item.trx_code} | ${item.periode_start} - ${item.periode_end}`,
        value: item.payroll_create_salary_id.toString()
    })),
    refetch }
}

