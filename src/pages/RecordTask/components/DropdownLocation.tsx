import { Label, Select } from "@/components"
import { Controller, useFormContext } from "react-hook-form"
import { useLocationList } from "../hooks"

type DropdownLocationProps = {
  approvalView?: boolean
  isDisabled?: boolean
  showCreate?: boolean
}

export const DropdownLocation = ({
  approvalView,
  isDisabled
}: DropdownLocationProps) => {
  const { control, clearErrors } = useFormContext()
  const { dropdown } = useLocationList()

  return (
    <section>
      <Label text="LOCATION" />

      <section className="flex gap-3">
        <Controller
          control={control}
          name="location_id"
          render={({ field, fieldState }) => (
            <Select
              ref={field.ref}
              className="grow"
              placeholder="Select Location"
              isDisabled={isDisabled || approvalView}
              options={dropdown ?? []}
              value={
                field.value
                  ? dropdown.find(
                      (item) => item.value === field.value?.toString()
                    )
                  : null
              }
              onChange={(e) => {
                if (e?.value) {
                  field.onChange(e?.value)
                  clearErrors("location_id")
                }
              }}
              error={fieldState.error?.message}
            />
          )}
        />
      </section>
    </section>
  )
}
