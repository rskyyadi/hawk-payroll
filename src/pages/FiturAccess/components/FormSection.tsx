import { Controller, useFormContext } from "react-hook-form"
import { FiturAccessFormType } from "../schemas/fiturAccessSchema"
import { useFeatureList, useRolePayrollList } from "@/utils"
import { Select } from "@/components"

export function FormSection(props: {
    action : "create" | "update" | "delete" | string
}) {

    const { control } = useFormContext<FiturAccessFormType>()

    const { dropdown: fiturList, isLoading: fiturListLoading } = useFeatureList()
    const { dropdown: roleList, isLoading: roleListLoading } = useRolePayrollList()


    return (
        <div className="flex-col gap-2">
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

            <div>
                <Controller
                    control={control}
                    name="payroll_fitur_id"
                    render={({ field, fieldState }) => (
                        <Select
                            options={fiturList}
                            value={fiturList.find(item => item.value === field.value)}
                            label="FITUR"
                            error={fieldState.error?.message}
                            isLoading={fiturListLoading}
                            onChange={(option) => field.onChange(option?.value)}
                            isDisabled={props.action === "delete"}
                        />
                    )}
                />
            </div>
        </div>
    )
}