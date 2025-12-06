import { ActionButton, Modal } from "@/components";
import { AuthContext } from "@/contexts";
import { ModalContext } from "@/pages/RecordSale/contexts";
import { getBasenamePath, useToggle } from "@/utils";
import { useContext, useRef } from "react";
import { Fragment } from "react/jsx-runtime";
import { envList } from "@/configs"

export function Update(props: {
    customerId: number
}) {
    const { isActive, setActive } = useToggle(false)

    return (
        <Fragment>
            <ActionButton.Update
                type="button"
                color="ghost"
                onClick={() => setActive(true)}
            />
            {isActive && <ModalSection toggle={() => setActive(false)} customerId={props.customerId} />}
        </Fragment>
    )
}

function ModalSection(props: {
    customerId: number
    toggle: () => void
}): JSX.Element {
    const { companyName } = getBasenamePath()
    const loading = useToggle(true)
    const { refetch } = useContext(ModalContext)
    const { token } = useContext(AuthContext)
    const ref = useRef<HTMLIFrameElement | undefined>()

    const toggle = () => {

        if (ref.current) {
            ref.current.contentWindow?.postMessage("message", "*")
        }

        refetch()
        props.toggle()
    }

    return (
        <Modal
            isOpen
            title="CUSTOMER DETAIL"
            closeModal={toggle}
        >
            <Modal.Body>
                <iframe
                    src={`${envList.erp_url}/${companyName}/iframe/customer-update/${props.customerId}/?token=${token}&permission=CR023`}
                    className="w-full h-full mt-[-50px]"
                    onLoad={loading.toggle}
                />
            </Modal.Body>
        </Modal>
    )
}