import { useCoreApi, useToggle } from "@/utils"
import { ListApprovalPayroll } from "../types"
import { Fragment } from "react/jsx-runtime"
import { Button, DateInput, Modal } from "@/components"
import { IoSendSharp } from "react-icons/io5"
import { useState } from "react"
import moment from "moment"
import toast from "react-hot-toast"
import { DetailSalary } from "./DetailSalary"

export function CreateApproval({
    data,
    refetch
}: {
    data: ListApprovalPayroll
    refetch: () => void
}) {
    const { isActive, toggle } = useToggle(false)

    return (
        <Fragment>
            <Button
                type="button"
                color="ghost"
                permission={""}
                onClick={toggle}
                disabled={Boolean(Number(data?.approve_status) === 3 || Number(data?.approve_status) === 4)}
            >
                <IoSendSharp />
            </Button>
            {isActive && 
                <ModalSection 
                    toggle={toggle} 
                    data={data} 
                    refetch={refetch} 
                />}
        </Fragment>
    )
}


function ModalSection(props: {
  toggle: () => void,
  data: ListApprovalPayroll,
  refetch: () => void
}): JSX.Element {
  const api = useCoreApi()
  const [date, setDate] = useState<string>(moment().format("YYYY-MM-DD"))


  const onSubmit = (date: string | undefined, status: number) => {
    return new Promise<void>((resolve) => {
      toast.promise(
        api.put(`/payroll-transaction-create-salary/approve_salary?payroll_create_salary_id=${props.data.payroll_create_salary_id}&approve_date=${date}&approve_status=${status}`),
        {
          loading: "Loading...",
          success: (res) => res.data.message,
          error: (err) => {
            console.log(err);
            
            return err.response.data.message ?? err.response.message
          }
        }
      ).then(() => {
        props.toggle()
        props?.refetch && props.refetch()
      }).catch(() => { }).finally(resolve)
    })
  }

  return (
    <Modal
      isOpen
      title="APPROVE SALARY"
      closeModal={props.toggle}
    >

      <Modal.Body>
        <DetailSalary 
            payroll_create_salary_id={props.data.payroll_create_salary_id}
            periode_start={props.data.periode_start}
            periode_end={props.data.periode_end} 
            trx_code={props.data.trx_code}
        />
      </Modal.Body>

      <Modal.Footer className="flex md:flex-row flex-col justify-between md:items-end gap-3">
        <DateInput
          placeholderText="Select Date"
          selected={moment(date).toDate()}
          className="w-full"
          label="APPROVAL DATE"
          onChange={(date: Date) => {
            const selectDate = moment(date).format("YYYY-MM-DD")
            setDate(selectDate)
          }}
        />

        <section className="flex gap-3">
          <Button onClick={props.toggle}>CANCEL</Button>
          <Button color="error" onClick={() => onSubmit(date, 3)}>REJECT</Button>
          <Button color="primary" onClick={() => onSubmit(date, 4)} >APPROVE</Button>
        </section>
      </Modal.Footer>

    </Modal>
  )
}