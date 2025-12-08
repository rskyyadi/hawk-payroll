import { ActionButton, Modal } from "@/components";
import { AuthContext } from "@/contexts";
import { ModalContext } from "@/pages/RecordSale/contexts";
import { getBasenamePath, useToggle } from "@/utils";
import { useContext, useRef } from "react";
import { Fragment } from "react/jsx-runtime";
import { envList } from "@/configs"

export function Update(props: {
    employeeId: number
}) {
    const { isActive, setActive } = useToggle(false)

    return (
        <Fragment>
            <ActionButton.Update
                type="button"
                color="ghost"
                onClick={() => setActive(true)}
            />
            {isActive && <ModalSection toggle={() => setActive(false)} employeeId={props.employeeId} />}
        </Fragment>
    )
}

function ModalSection(props: {
    employeeId: number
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

    console.log(`${envList.erp_url}/${companyName}/iframe/employee-update/${props.employeeId}/?token=${token}&permission=CR023`);
    

    return (
        <Modal
            isOpen
            title="EMPLOYEE DETAIL"
            closeModal={toggle}
        >
            <Modal.Body>
                <iframe
                    src={`${envList.erp_url}/${companyName}/iframe/employee-update/${props.employeeId}/?token=${token}&permission=CR023`}
                    className="w-full h-full mt-[-50px]"
                    onLoad={loading.toggle}
                />
            </Modal.Body>
        </Modal>
    )
}