import { ActionButton } from "@/components";
import { useCoreApi } from "@/utils";
import toast from "react-hot-toast";

export function Delete(props: {
    payroll_payment_salary_id: number
    employee_id: number
    period_id: number
    refetch?: () => void
}) {

    const api = useCoreApi()

     const handleDeleteData = async () => {
      await toast
        .promise(api.delete(`/payroll-register-payslip/delete-payment-salary`, {params: {
            payroll_payment_salary_id: props.payroll_payment_salary_id,
            employee_id: props.employee_id,
            period_id: props.period_id
        }}), {
          loading: "Loading...",
          success: (res) => res?.data?.message,
          error: (err) => err?.response?.data?.message
        })
        .then(() => {
          props.refetch && props.refetch()
        })
        .finally(() => {
        })
    }

    return (
        <>
             <ActionButton.Delete onClick={handleDeleteData} />
        </>
    )
}