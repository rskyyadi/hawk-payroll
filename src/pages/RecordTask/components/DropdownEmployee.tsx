/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */

import { Button, Label, Select } from "@/components"
import { SelectOption } from "@/types"
import { useToggle } from "@/utils"
import { useEffect } from "react"
import { Controller, useFormContext } from "react-hook-form"
import { TbPlus } from "react-icons/tb"
import { useDropdownEmployee } from "../hooks"

export type DropdownEmployeeProps = {
  approvalView?: boolean
  isEdit?: boolean
  label?: string
  disabled?: boolean
  name?: string
  showCreate?: boolean
  onChange?: (data: SelectOption) => void
}

export const DropdownEmployee = ({
  approvalView,
  isEdit = false,
  disabled,
  label = "EMPLOYEE",
  name = "employee_id",
  showCreate = true,
  onChange
}: DropdownEmployeeProps) => {
  const { dropdown, isLoading, refetch } = useDropdownEmployee()
  const { control } = useFormContext()
  const modalCreateEmployee = useToggle(false)

  useEffect(() => {
    if (!modalCreateEmployee.isActive) {
      refetch()
    }
  }, [modalCreateEmployee.isActive])

  return (
    <>
      <Label text={label} />
      <section className="flex gap-3">
        <Controller
          control={control}
          name={name}
          render={({ field, fieldState }) => (
            <Select
              className="grow"
              placeholder="Select Employee"
              isLoading={isLoading}
              options={dropdown}
              value={
                field.value
                  ? dropdown.find((e) => field.value.toString() === e.value)
                  : null
              }
              isDisabled={isEdit || approvalView || disabled}
              onChange={(e: any) => {
                field.onChange(e?.value)

                if (onChange) {
                  onChange(e)
                }
              }}
              error={fieldState.error?.message}
            />
          )}
        />

        <Button
          color="primary"
          className={`px-2 ${
            approvalView || !showCreate ? "hidden" : "false"
          } `}
          onClick={modalCreateEmployee.toggle}>
          <TbPlus size={24} />
        </Button>
      </section>
    </>
  )
}
