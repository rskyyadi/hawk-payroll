// React
import { Fragment, useContext, useRef } from "react"

// Components
import { Button, Loading, Modal } from "@/components"

// Configs
import { envList } from "@/configs"

// Contexts
import { AuthContext } from "@/contexts"
import { ModalContext } from "../contexts"

// Icons
import { TbPlus } from "react-icons/tb"

// Utils
import { getBasenamePath, useToggle } from "@/utils"

export function AddSalesPerson(): JSX.Element {
  // Hooks
  const { isActive, setActive } = useToggle(false)

  return (
    <Fragment>
      <Button
        color="primary"
        className="btn-sm"
        onClick={() => setActive(true)}
      >
        <TbPlus />
      </Button>
      
      {isActive && <ModalSection toggle={() => setActive(false)} />}
    </Fragment>
  )
}

function ModalSection(params: {
  toggle: () => void
}): JSX.Element {
  // Vars
  const { companyName } = getBasenamePath()

  // Hooks
  const loading = useToggle(true)
  const ref = useRef<HTMLIFrameElement | undefined>()
  const { refetch } = useContext(ModalContext)
  const { token } = useContext(AuthContext)

  // Functions
  const toggle = () => {
    if (ref.current) {
      ref.current.contentWindow?.postMessage("message", "*")
    }

    refetch()
    params.toggle()
  }

  return (
    <Modal
      isOpen
      title="CREATE NEW EMPLOYEE"
      closeModal={toggle}
    >
      <Modal.Body>
        {loading.isActive && <Loading loading />}

        <iframe
          // @ts-expect-error
          ref={ref}
          src={`${envList.erp_url}/${companyName}/industry/iframe/create-employee?token=${token}&permission=CT021`}
          className="w-full h-full"
          onLoad={loading.toggle}
        />
      </Modal.Body>

      <Modal.Footer>
        <Button
          onClick={toggle}
        >
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  )
}