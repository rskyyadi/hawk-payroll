import { create } from "zustand"
import { PayrollRow } from "@/pages/Salary/Transaction/types/SalaryTypes"

type SelectedSalaryState = {
    selectedRows: PayrollRow[]
    toggleRow: (row: PayrollRow, checked: boolean) => void
    toggleAll: (rows: PayrollRow[], checked: boolean) => void
    clear: () => void
}

export const useSelectedSalaryRows = create<SelectedSalaryState>((set) => ({
    selectedRows: [],

    toggleRow: (row, checked) =>
        set((state) => {
        if (row.date_payment !== null) return state

        if (checked) {
            if (state.selectedRows.some(r => r.employee_id === row.employee_id)) {
            return state
            }
            return { selectedRows: [...state.selectedRows, row] }
        }

        return {
            selectedRows: state.selectedRows.filter(
            r => r.employee_id !== row.employee_id
            ),
        }
        }),


    toggleAll: (rows, checked) =>
        set((state) => {
            console.log(state);
            
            const selectable = rows.filter(
                r => r.date_payment === null
            )

            if (checked) {
                return { selectedRows: selectable }
            }

            return { selectedRows: [] }
        }),

    clear: () => set({ selectedRows: [] }),
}))
