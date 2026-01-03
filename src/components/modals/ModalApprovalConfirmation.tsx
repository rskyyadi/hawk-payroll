import { IoIosWarning } from "react-icons/io"
import { Button, Modal } from "../actions"

type ModalApprovalConfirmation = {
  type: "approved" | "rejected"
  show: boolean
  onHide: () => void
  onButtonClick: () => void
}

export const ModalApprovalConfirmation = (props: ModalApprovalConfirmation) => {

  return (
    <Modal
      isOpen={props?.show} 
      size="md" 
      closeModal={props?.onHide} 
      title={`Confirmation ${props?.type === "approved" ? "Approve" : "Reject"} Data`}
      style={{ maxWidth: 600, borderRadius: 10 }}
    >
      <Modal.Body style={{ minHeight: 260, maxHeight: "none", height: "auto" }}> 
        <div className="flex flex-col items-center justify-center min-h-[220px] space-y-6">
          <div className="text-center">
            <div className="flex justify-center"><IoIosWarning className="h-[130px] w-[130px] text-primary" /></div>
            <h2 className="text-2xl font-bold text-zinc-800">Confirmation</h2>
            <p className="text-sm text-zinc-500 mt-2">
              Are you sure you want to {props?.type === "approved" ? "approve" : "reject"} this transaction?
            </p>
          </div>
        </div>

        <div className="flex w-full">
          <div className="lg:flex gap-2">
            <Button
              color={props?.type === "approved" ? "primary" : "error"}
              className="text-white w-full lg:w-[272px] rounded-[10px]"
              onClick={props?.onButtonClick}
            >
              {props?.type === "approved" ? "APPROVE" : "REJECT"}
            </Button> 
            <Button 
              className="text-white w-full lg:w-[272px] rounded-[10px] bg-[#A8A8A8] hover:bg-[#8C8B8B]"
              onClick={props?.onHide}
            >
              CANCEL
            </Button> 
          </div>
        </div>
      </Modal.Body>
    </Modal>
  )
}