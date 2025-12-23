import { Controller, useFormContext } from "react-hook-form"
import { StaffAccessFormType } from "../schemas/staffAccessSchema"
import { useEmployeeList, useRolePayrollList } from "@/utils"
import { Select } from "@/components"

export function FormSection(props: {
    action : "create" | "update" | "delete" | string
}) {

    const { control } = useFormContext<StaffAccessFormType>()

    const { dropdown: employeeList, isLoading: employeeListLoading } = useEmployeeList()
    const { dropdown: roleList, isLoading: roleListLoading } = useRolePayrollList()


    return (
        <div className="flex-col gap-2">
            <div>
                <Controller
                    control={control}
                    name="employee_id"
                    render={({ field, fieldState }) => (
                        <Select
                            options={employeeList}
                            value={employeeList.find(item => item.value === field.value)}
                            label="Employee"
                            error={fieldState.error?.message}
                            isLoading={employeeListLoading}
                            onChange={(option) => field.onChange(option?.value)}
                            isDisabled={props.action === "delete"}
                        />
                    )}
                />
            </div>

            <div>
                <Controller
                    control={control}
                    name="payroll_role_id"
                    render={({ field, fieldState }) => (
                        <Select
                            options={roleList}
                            value={roleList.find(item => item.value === field.value)}
                            label="ROLE"
                            error={fieldState.error?.message}
                            isLoading={roleListLoading}
                            onChange={(option) => field.onChange(option?.value)}
                            isDisabled={props.action === "delete"}
                        />
                    )}
                />
            </div>
        </div>
    )
}