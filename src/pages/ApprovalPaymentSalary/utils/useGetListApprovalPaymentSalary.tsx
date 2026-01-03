import { useEffect, useState } from "react"
import { useCoreApi } from "@/utils"
import { SuccessFetch } from "@/types"
import { ApprovalPaymentSalaryListSchema, ApprovalPaymentSalaryParams } from "../types"

type DataType = {
  payload: ApprovalPaymentSalaryListSchema
}

export const useGetListApprovalPaymentSalary = (props: ApprovalPaymentSalaryParams) => {
  const api = useCoreApi()
  const [data, setData] = useState<ApprovalPaymentSalaryListSchema | null>(null)
  const [loading, setLoading] = useState(true)

  const params: { [key: string]: number | string | undefined } = {};
  if (props?.payroll_payment_salary_id) params.payroll_payment_salary_id = props?.payroll_payment_salary_id;
  if (props?.approve_status) params.approve_status = props?.approve_status;

  const fetchUrl = () => api.get("/payroll-transaction-payment-salary/get_data_payment_salary", { params })

  const fetchData = () => {
    setLoading(true)

    fetchUrl()
    .then((res: SuccessFetch<DataType>) => setData(res.data.payload))
    .catch(() => setData(null))
    .finally(() => setLoading(false))
  }

  const refetch = () => fetchData()

  useEffect(() => {
    fetchData()

    return () => {
      setData(null)
      setLoading(true)
    }

    // eslint-disable-next-line
  }, [props])

  return { data, loading, refetch, setData }
}

