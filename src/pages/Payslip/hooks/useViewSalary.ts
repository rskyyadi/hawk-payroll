import { useCoreApi } from "@/utils"
import { useEffect, useState } from "react"
import { SuccessFetch } from "@/types"
import { ViewDataPaymentType } from "../types/PayslipType"

export function useViewSalary(
  {
    payroll_payment_salary_id,
    enabled = true
  }: {
    payroll_payment_salary_id?: number
    enabled?: boolean
  }
) {
  const initialPayload: ViewDataPaymentType = {
    data_header: [],
    data_detail: [],
  }

  const api = useCoreApi()
  const [data, setData] = useState<ViewDataPaymentType>(initialPayload)
  const [isLoading, setLoading] = useState(false)

  const params: { [key: string]: number | string | undefined } = {}
  if (payroll_payment_salary_id) {
    params.payroll_payment_salary_id = payroll_payment_salary_id
  }

  const refetch = async () => {
    if (!enabled || !payroll_payment_salary_id) return

    setLoading(true)
    try {
      const res: SuccessFetch<{ payload: ViewDataPaymentType }> =
        await api.get(
          "/payroll-register-payslip/view_data_payment_salary",
          { params }
        )

      setData(res.data.payload)
    } catch {
      setData(initialPayload)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (enabled) {
      refetch()
    }

    return () => {
      setData(initialPayload)
      setLoading(false)
    }
    // eslint-disable-next-line
  }, [enabled, payroll_payment_salary_id])

  return { data, isLoading, refetch }
}
