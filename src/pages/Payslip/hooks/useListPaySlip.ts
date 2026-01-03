// React
import { useCoreApi } from "@/utils"
import { useEffect, useState } from "react"
import { SuccessFetch } from "@/types"
import { PaySlipType } from "../types/PayslipType";


export function useListPaySlip({ payroll_create_salary_id, divisi_id, department_id, periode_id }: { payroll_create_salary_id: number, divisi_id: number, department_id: number, periode_id: number }) {

    const initialPayload: PaySlipType = {
        columns: {
            income: [],
            deduction: [],
        },
        rows: [],
    };

    // Hooks
    const api = useCoreApi()
    const [data, setData] = useState<PaySlipType>(initialPayload)
    const [isLoading, setLoading] = useState(true)

    const params: { [key: string]: number | string | undefined } = {};
    if (payroll_create_salary_id) params.payroll_create_salary_id = payroll_create_salary_id;
    if (divisi_id) params.divisi_id = divisi_id;
    if (department_id) params.divisi_id = department_id;
    if (periode_id) params.periode_id = periode_id;

    function refetch() {
        setLoading(true)

        api.get("/payroll-register-payslip/get_data_payment_salary", { params }).then((res: SuccessFetch<{
            payload: PaySlipType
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
    }, [payroll_create_salary_id, divisi_id, department_id, periode_id])

    return { data, isLoading, refetch }
}