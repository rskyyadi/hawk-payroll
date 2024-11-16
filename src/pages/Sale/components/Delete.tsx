// React
import { Fragment, useContext } from "react"

// Components
import { ActionButton, Button, Input, Modal } from "@/components"

// Contexts
import { ListContext } from "../contexts"

// Third-Party Libraries
import moment from "moment"
import toast from "react-hot-toast"

// Types
import type { ListType } from "../types"

// Utils
import { convertNumber, useApi, useToggle } from "@/utils"

export function Delete(props: {
    data: ListType
}) {
    const { isActive, toggle } = useToggle(false)

    return (
        <Fragment>
            <ActionButton.Delete
                className="text-error"
                onClick={toggle}
            />

            {isActive &&
                <ModalSection
                    toggle={toggle}
                    data={props.data}
                />}
        </Fragment>
    )
}


function ModalSection(props: {
    data: ListType,
    toggle: () => void,
    refetch?: () => void
}) {
    // Hooks
    const api = useApi()
    const { refetch } = useContext(ListContext)

    const onDelete = () => {
        return new Promise<void>((resolve) => {
            toast.promise(
                api.delete(`/invoice/delete/${props.data.invoice_id}`),
                {
                    loading: "Loading...",
                    success: (res) => res.data.message,
                    error: (err) => err.response.data.message ?? err.response.message
                }
            ).then(() => {
                props.toggle()
                refetch()
            }).catch(() => { }).finally(resolve)
        })
    }

    return (
        <Modal
            isOpen
            title="DELETE SALE"
            closeModal={props.toggle}
        >
            <Modal.Body>
                <Fragment>
                    <small className="text-lg font-medium text-red-400">
                        Are you sure want to delete this data?
                    </small>

                    <Input disabled label="INVOICE ID" value={props.data.trx_code}/>
                    <Input disabled label="INVOICE DATE" value={moment(props.data.transaction_date).format("DD-MM-YYYY")}/>
                    <Input disabled label="EMPLOYEE" value={props.data.employee.employee_name}/>
                    <Input disabled label="LOCATION" value={props.data.location.location_name}/>
                    <Input disabled label="CUSTOMER" value={props.data.customer.customer_name}/>
                    <Input disabled label="QTY ORDER" value={props.data.qty_order ? convertNumber(props.data.qty_order).intoNormalAmount : 0}/>
                    <Input disabled label="TOTAL SALES" value={props.data.total_sales ?convertNumber(props.data.total_sales).intoCurrency : 0}/>
                    <Input disabled label="TOTAL PAID" value={props.data.total_paid ? convertNumber(props.data.total_paid).intoNormalAmount : 0}/>
                    <Input disabled label="TOTAL EXCHANGE" value={props.data.exchange ? convertNumber(props.data.exchange).intoNormalAmount : 0}/>

                </Fragment>
            </Modal.Body>

            <Modal.Footer>
                <Button
                    type="button"
                    color="error"
                    onClick={onDelete}
                >
                    Delete
                </Button>
            </Modal.Footer>
        </Modal>
    )
}