import { Select } from "@/components"
import { APPROVE_STATUS } from "../vars"

type DropdownApproveProps = {
  value?: string
  className?: string
  isDisabled?: boolean
  onChange?: (value?: string) => void
}

export const DropdownApprove = ({
  value,
  className = "",
  onChange,
  isDisabled
}: DropdownApproveProps) => {
  const dropdown = Object.values(APPROVE_STATUS)
    .filter((item) => typeof item === "number")
    .map((item) => ({
      value: (item as unknown as number).toString(),
      label: APPROVE_STATUS[item as number]
    }))

  return (
    <section className="flex gap-3">
      <Select
        isDisabled={isDisabled}
        className={className}
        placeholder="Select Status"
        options={dropdown ?? []}
        value={value ? dropdown.find((item) => item.value === value?.toString()) : null}
        onChange={(e) => {
          if (onChange) {
            onChange(e?.value)
          }
        }}
      />
    </section>
  )
}
