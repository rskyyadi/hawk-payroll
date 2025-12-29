// React
import { useCoreApi } from "@/utils"
import { useEffect, useState } from "react"
import { SuccessFetch } from "@/types"

export function useGenerateCode({ date }: { date: string }) {

    // Hooks
    const api = useCoreApi()
    const [data, setData] = useState<string | null>(null)
    const [isLoading, setLoading] = useState(true)

    useEffect(() => {
        setLoading(true)

            api.get("/payroll-transaction-payment-salary/generate_payment_salary_trx_code", { params: { transaction_date: date } }).then((res: SuccessFetch<{
                payload: {
                    trx_code: string
                }
            }>) => {
                setData(res.data.payload.trx_code)
            }).catch(() => {
                setData(null)
            }).finally(() => {
                setLoading(false)
            })

        return () => {
            setData(null)
            setLoading(true)
        }

        // eslint-disable-next-line
    }, [date])

    return { data, isLoading }
}