// React
import { useCoreApi } from "@/utils"
import { useEffect, useState } from "react"
import { SuccessFetch } from "@/types"
import { PaymentSalaryType } from "../types/PaymentSalaryTypes";


export function useListDataSalary({ payroll_create_salary_id, employee_id }: { payroll_create_salary_id: number, employee_id: number }) {

    const initialPayload: PaymentSalaryType = {
        data_header: [],
        component: [],
    };

    // Hooks
    const api = useCoreApi()
    const [data, setData] = useState<PaymentSalaryType>(initialPayload)
    const [isLoading, setLoading] = useState(true)

    const params: { [key: string]: number | string | undefined } = {};
    if (payroll_create_salary_id) params.payroll_create_salary_id = payroll_create_salary_id;
    if (employee_id) params.employee_id = employee_id;

    function refetch() {
        setLoading(true)

        api.get("/payroll-transaction-payment-salary/get_data_salary", { params }).then((res: SuccessFetch<{
            payload: PaymentSalaryType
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
    }, [payroll_create_salary_id, employee_id])

    return { data, isLoading, refetch }
}