// React
import { Fragment } from "react"

// Components
import { ButtonSection } from "."

// Icons
import { TbSearch } from "react-icons/tb"

// Utils
import { Modal } from "@/components"
import Sale from "@/pages/Sale"
import { ListType } from "@/pages/Sale/types"
import { useToggle } from "@/utils"

type QuickFindProps = {
  handleClickInvoice?: (data: ListType, index: number, onComplete?: () => void) => void
}

export function QuickFind({ handleClickInvoice }: QuickFindProps): JSX.Element {
  // Hooks
  const { isActive, toggle } = useToggle(false)

  return (
    <Fragment>
      <ButtonSection
        icon={TbSearch}
        label="Quick Find"
        onClick={toggle}
      />

      {isActive && <ModalSection handleClickInvoice={handleClickInvoice} toggle={toggle} />}
    </Fragment>
  )
}

function ModalSection(params: QuickFindProps & {
  toggle: () => void
}): JSX.Element {
  return (
    <Modal
      isOpen
      title="QUICK FIND"
      closeModal={params.toggle}
    >
      <Modal.Body>
        <Sale asModal handleClickItem={params.handleClickInvoice} toggle={params.toggle} />
      </Modal.Body>
    </Modal>
  )
}