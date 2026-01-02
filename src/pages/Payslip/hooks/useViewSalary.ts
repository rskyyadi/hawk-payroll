import { useCoreApi } from "@/utils"
import { useCallback, useEffect, useState } from "react"
import { ViewDataPaymentType } from "../types/PayslipType"

export function useViewSalary({
  payroll_payment_salary_id,
  enabled = false
}: {
  payroll_payment_salary_id: number[]
  enabled?: boolean
}) {
  const api = useCoreApi()
  const [data, setData] = useState<ViewDataPaymentType[]>([])
  const [isLoading, setLoading] = useState(false)

  const refetch = useCallback(async () => {
    if (!enabled || payroll_payment_salary_id.length === 0) return

    setLoading(true)
    try {
      const res = await api.post(
        "/payroll-register-payslip/view_data_payment_salary",
        payroll_payment_salary_id
      )

      setData(res.data.payload ?? [])
    } finally {
      setLoading(false)
    }
  }, [enabled, payroll_payment_salary_id.join(",")])

  useEffect(() => {
    refetch()
  }, [refetch])

  return { data, isLoading, refetch }
}
