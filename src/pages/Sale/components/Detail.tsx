import { Button, Modal } from "@/components";
import { AuthContext } from "@/contexts";
import { ModalContext } from "@/pages/RecordSale/contexts";
import { getBasenamePath, useToggle } from "@/utils";
import { useContext } from "react";
import { IoSendSharp } from "react-icons/io5";
import { Fragment } from "react/jsx-runtime";
import { envList } from "@/configs"

export function Detail(props: {
    invoiceId: number
}) {
    const { isActive, setActive } = useToggle(false)

    return (
        <Fragment>
            <Button 
                type="button" 
                color="ghost"
                onClick={() => setActive(true)} 
                >
                <IoSendSharp />
            </Button>
            {isActive && <ModalSection toggle={() => setActive(false)} invoiceId={props.invoiceId} />}
        </Fragment>
    )
}

function ModalSection(props: {
    invoiceId: number
    toggle: () => void
}): JSX.Element {
    const { companyName } = getBasenamePath()
    const loading = useToggle(true)
    const { refetch } = useContext(ModalContext)
    const { token } = useContext(AuthContext)

    const toggle = () => {
    
        refetch()
        props.toggle()
      }

    return (
        <Modal
            isOpen
            title="INVOICE DETAIL"
            closeModal={toggle}
        >
            <Modal.Body>
                <iframe
                    src={`${envList.erp_url}/${companyName}/iframe/invoice-detail/${props.invoiceId}?token=${token}`}
                    className="w-full h-[870px] mt-[-150px]"
                    onLoad={loading.toggle}
                />
            </Modal.Body>
        </Modal>
    )
}