// Components
import { Button } from "@/components"
import { FaEdit } from "react-icons/fa"

export function EditButton(params: { onClick?: () => void }): JSX.Element {
  return (
    <Button
      type="button"
      color="primary"
      className="btn-sm join-item"
      onClick={params.onClick}
    >
      <FaEdit />
    </Button>
  )
}