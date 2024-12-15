import { ActionButton, Modal } from "@/components";
import { AuthContext } from "@/contexts";
import { ModalContext } from "@/pages/RecordSale/contexts";
import { getBasenamePath, useToggle } from "@/utils";
import { useContext, useRef } from "react";
import { Fragment } from "react/jsx-runtime";
import { envList } from "@/configs"

export function Update(props: {
    vendorId: number
}) {
    const { isActive, setActive } = useToggle(false)

    return (
        <Fragment>
            <ActionButton.Update
                type="button"
                color="ghost"
                onClick={() => setActive(true)}
            />
            {isActive && <ModalSection toggle={() => setActive(false)} vendorId={props.vendorId} />}
        </Fragment>
    )
}

function ModalSection(props: {
    vendorId: number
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
            title="VENDOR DETAIL"
            closeModal={toggle}
        >
            <Modal.Body>
                <iframe
                    src={`${envList.erp_url}/${companyName}/industry/iframe/vendor-update/${props.vendorId}/?token=${token}&permission=CR033`}
                    className="w-full h-full"
                    onLoad={loading.toggle}
                />
            </Modal.Body>
        </Modal>
    )
}