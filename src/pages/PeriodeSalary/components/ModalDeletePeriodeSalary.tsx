import { useCoreApi } from "@/utils"
import { useState } from "react"
import toast from "react-hot-toast"
import { PeriodeSalaryListSchema } from "../types"
import { Button, Input, Modal } from "@/components"

type ModalDeletePeriodeSalary = {
  data: PeriodeSalaryListSchema | null
  show: boolean
  onHide?: () => void
  refetch?: () => void
}

export const ModalDeletePeriodeSalary = (props: ModalDeletePeriodeSalary) => {
  const api = useCoreApi()
  const [loading, setLoading] = useState(false)

  const onDeletePeriodeSalary = () => {
    setLoading(true)

    return new Promise<void>((resolve) => {
      toast.promise(api.delete(`/payroll-periode/delete/${props?.data?.payroll_periode_id}`), {
        loading: "Loading...",
        success: (res) => res?.data?.message,
        error: (err) => err?.response?.data?.message
      })
      .then(() => {
        props?.refetch?.()
        props?.onHide?.()
      })
      .catch(() => {})
      .finally(() => {
        resolve()
        setLoading(false)
      })
    })
  }

  return (
    <Modal
      isOpen={props?.show}
      title="DELETE PERIODE SALARY"
      size="xl"
      closeModal={props?.onHide}
    >
      <Modal.Body>
        <small className="text-lg font-medium text-red-400">Are you sure want to delete this data?</small>
        <Input disabled label="PERIODE NAME" defaultValue={props?.data?.payroll_periode_name ?? "-"} />
      </Modal.Body>
      <Modal.Footer>
        <Button
          type="button"
          color="error"
          disabled={loading}
          loading={loading ? "true" : undefined}
          onClick={onDeletePeriodeSalary}
        >
          Delete
        </Button>
      </Modal.Footer>
    </Modal>
  )
}