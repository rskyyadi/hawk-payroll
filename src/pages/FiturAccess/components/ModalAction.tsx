import { Button, Modal } from "@/components";
import { FormProvider, useForm } from "react-hook-form";
import { FiturAccessFormType, fiturAccessSchema } from "../schemas/fiturAccessSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { FormSection } from "./FormSection";
import toast from "react-hot-toast";
import { useCoreApi } from "@/utils";
import { FiturAccessType } from "../types/FiturAccessType";

type StateType = {
    isOpen: boolean
    action: "update" | "delete" | "create" | string
    data: FiturAccessType | null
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

    const methods = useForm<FiturAccessFormType>({
        defaultValues: {
            role_fitur_id: modal?.data?.role_fitur_id ?? null,
            payroll_role_id: String(modal?.data?.payroll_role_id) ?? "",
            payroll_fitur_id: String(modal?.data?.payroll_fitur_id) ?? "",
        },
        resolver: yupResolver(fiturAccessSchema)
    })

    const onSubmit = (value: FiturAccessFormType) => {
        const url = modal.action === "delete" 
            ? api.delete(`/payroll-role-fitur/delete/${value.role_fitur_id}`) 
            : api.post("/payroll-role-fitur/save", value)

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