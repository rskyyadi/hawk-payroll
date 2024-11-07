// React
import { Fragment } from "react"

// Components
import { ButtonSection } from "."

// Icons
import { TbSearch } from "react-icons/tb"

// Utils
import { useToggle } from "@/utils"
import { Modal } from "@/components"
import Sale from "@/pages/Sale"

export function QuickFind(): JSX.Element {
  // Hooks
  const { isActive, toggle } = useToggle(false)

  return (
    <Fragment>
      <ButtonSection
        icon={TbSearch}
        label="Quick Find"
        onClick={toggle}
      />

      {isActive && <ModalSection toggle={toggle} />}
    </Fragment>
  )
}

function ModalSection(params: {
  toggle: () => void
}): JSX.Element {
  return (
    <Modal
      isOpen
      title="QUICK FIND"
      closeModal={params.toggle}
    >
      <Modal.Body>
        <Sale asModal />
      </Modal.Body>
    </Modal>
  )
}