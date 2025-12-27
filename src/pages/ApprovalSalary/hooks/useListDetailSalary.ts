// React
import { useCoreApi } from "@/utils"
import { useEffect, useState } from "react"
import { SuccessFetch } from "@/types"
import { PayrollResponse } from "@/pages/Salary/Transaction/types/SalaryTypes"


export function useListDetailSalary({ payroll_create_salary_id }: { payroll_create_salary_id: number }) {

    const initialPayload: PayrollResponse = {
        columns: {
            income: [],
            deduction: [],
        },
        rows: [],
    };

    // Hooks
    const api = useCoreApi()
    const [data, setData] = useState<PayrollResponse>(initialPayload)
    const [isLoading, setLoading] = useState(true)

    const params: { [key: string]: number | string | undefined } = {};
    if (payroll_create_salary_id) params.payroll_create_salary_id = payroll_create_salary_id;

    function refetch() {
        setLoading(true)

        api.get("/payroll-transaction-create-salary/get_data_create_salary", { params }).then((res: SuccessFetch<{
            payload: PayrollResponse
        }>) => {
            setData(res.data.payload)
        }).catch(() => {
            setData(initialPayload)
        }).finally(() => {
            setLoading(false)
        })
    }

    useEffect(() => {
        refetch()

        return () => {
            setData(initialPayload)
            setLoading(true)
        }

        // eslint-disable-next-line
    }, [payroll_create_salary_id])

    return { data, isLoading, refetch }
}