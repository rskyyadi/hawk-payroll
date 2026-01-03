import { create } from "zustand"
import { ApprovalPaymentSalaryListSchema } from "../types"
import { ApprovalEnum } from "@/enums"

type UseSelectedApprovalPaymentSalary = {
  selectedRows: ApprovalPaymentSalaryListSchema["rows"]
  toggleRow: (row: ApprovalPaymentSalaryListSchema["rows"][number], checked: boolean) => void
  toggleAll: (rows: ApprovalPaymentSalaryListSchema["rows"], checked: boolean) => void
  clear: () => void
}

export const useSelectedApprovalPaymentSalary = create<UseSelectedApprovalPaymentSalary>((set) => ({
  selectedRows: [],

  toggleRow: (row, checked) => set((state) => {
    if (row?.approve_status !== ApprovalEnum.PENDING) return state

    if (checked) { 
      if (state?.selectedRows?.some(val => val?.payroll_payment_salary_id === row?.payroll_payment_salary_id)) {
        return state
      }
      return { selectedRows: [...state.selectedRows, row] }
    }

    return { selectedRows: state?.selectedRows?.filter(val => val?.payroll_payment_salary_id !== row?.payroll_payment_salary_id) }
  }),

  toggleAll: (rows, checked) => set(() => {
    const selectable = rows?.filter(val => val?.approve_status === ApprovalEnum.PENDING)

    if (checked) {
      return { selectedRows: selectable }
    }

    return { selectedRows: [] }
  }),

  clear: () => set(() => ({ selectedRows: [] })),
}))
