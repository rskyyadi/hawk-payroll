// Components
import { Button } from "@/components"

// Icons
import { LuFileEdit } from "react-icons/lu"

export function EditButton(params: { onClick?: () => void }): JSX.Element {
  return (
    <Button
      type="button"
      color="primary"
      className="btn-sm join-item"
      onClick={params.onClick}
    >
      <LuFileEdit />
    </Button>
  )
}