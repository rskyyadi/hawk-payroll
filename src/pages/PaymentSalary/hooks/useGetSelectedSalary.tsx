import { useEffect, useState } from "react"
import { useCoreApi } from "@/utils"
import { SuccessFetch } from "@/types"
import { PayrollResponse } from "@/pages/Salary/Transaction/types/SalaryTypes"

type DataType = {
  payload: PayrollResponse
}

export const useGetSelectedSalary = ({
  payroll_create_salary_id,
  employee_ids,
}: {
  payroll_create_salary_id: number
  employee_ids: number[]
}) => {

  const initialPayload: PayrollResponse = {
      columns: {
          income: [],
          deduction: [],
      },
      rows: [],
  };

  const api = useCoreApi()
  const [data, setData] = useState<PayrollResponse>(initialPayload)
  const [loading, setLoading] = useState(true)

  const params = { payroll_create_salary_id:payroll_create_salary_id }

  const fetchData = () => {
    setLoading(true)

    api.post("/payroll-transaction-create-salary/get_data_create_salary_post", employee_ids, { params:params })
    .then((res: SuccessFetch<DataType>) => setData(res.data.payload))
    .catch(() => setData(initialPayload))
    .finally(() => setLoading(false))
  }

  const refetch = () => fetchData()

  useEffect(() => {
    if (!payroll_create_salary_id || employee_ids.length === 0) return
  
    fetchData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [payroll_create_salary_id])

  return { data, loading, refetch }
}

