import { Button, Modal } from "@/components";
import { FormProvider, useForm } from "react-hook-form";
import { StaffAccessFormType, staffAccessSchema } from "../schemas/staffAccessSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { FormSection } from "./FormSection";
import { StaffAccessType } from "../types/StaffAccessType";
import toast from "react-hot-toast";
import { useCoreApi } from "@/utils";

type StateType = {
    isOpen: boolean
    action: "update" | "delete" | "create" | string
    data: StaffAccessType | null
}

export function ModalAction({
    modal,
    setModal,
    refetch
}: {
    modal: StateType,
    setModal: React.Dispatch<React.SetStateAction<StateType>>
    refetch: () => void
}) {

    const api = useCoreApi();

    const methods = useForm<StaffAccessFormType>({
        defaultValues: {
            employee_id: String(modal?.data?.employee_id) ?? "",
            payroll_role_id: String(modal?.data?.payroll_role_id) ?? "",
            payroll_employee_access_id: modal?.data?.payroll_employee_access_id ?? null,
        },
        resolver: yupResolver(staffAccessSchema)
    })


    const onSubmit = (value: StaffAccessFormType) => {

        const url = modal.action === "delete" 
            ? api.delete(`/payroll-employee-access/delete/${value.payroll_employee_access_id}`) 
            : api.post("/payroll-employee-access/save", value)

        return new Promise<void>((resolve) => {
            toast.promise(url,
                {
                    loading: "Loading...",
                    success: (res) => res.data.message,
                    error: (err) => err.response.data.message ?? err.response.message
                }
            ).then(() => {
                setModal({
                    isOpen: false,
                    action: "",
                    data: null
                })

                refetch()
            }).catch(() => { }).finally(resolve)
        })
    }

    return (
        <Modal
            isOpen
            title={modal.action === "update" ? "UPDATE STAFF ACCESS" : modal.action === "delete" ? "DELETE STAFF ACCESS" : "CREATE STAFF ACCESS"}
            closeModal={() => {
                setModal({
                    isOpen: false,
                    action: "",
                    data: null
                })
            }}
        >
            <FormProvider {...methods}>
                <form onSubmit={methods.handleSubmit(onSubmit)}>
                    <Modal.Body>
                        <FormSection 
                            action={modal.action}
                        />
                    </Modal.Body>

                    <Modal.Footer className="text-end">
                        <Button
                            type="submit"
                            color={modal.action === "delete" ? "error" : "primary"}
                            loading={methods.formState.isSubmitting ? "true" : undefined}
                        >
                            {modal.action === "update" ? "UPDATE" : modal.action === "delete" ? "DELETE" : "CREATE"}
                        </Button>
                    </Modal.Footer>
                </form>
            </FormProvider>

        </Modal>
    )
}