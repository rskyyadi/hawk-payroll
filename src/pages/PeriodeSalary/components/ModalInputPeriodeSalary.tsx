import { useCoreApi } from "@/utils"
import toast from "react-hot-toast"
import { PeriodeSalaryListSchema } from "../types"
import { Button, Input, Label, Modal } from "@/components"
import * as yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup"
import { Controller, useForm } from "react-hook-form"
import { useEffect } from "react"

type ModalInputPeriodeSalary = {
  data: PeriodeSalaryListSchema | null
  show: boolean
  onHide?: () => void
  refetch?: () => void
}

export const ModalInputPeriodeSalary = (props: ModalInputPeriodeSalary) => {
  const api = useCoreApi()

  const defaultValues: PeriodeSalaryListSchema = {
   payroll_periode_id: props?.data?.payroll_periode_id ?? null,
   payroll_periode_name: props?.data?.payroll_periode_name ?? "",
   description: props?.data?.description ?? "",
  };
  const validationSchema = yup.object().shape({
    payroll_periode_name: yup.string().label("Periode name").required(),
    description: yup.string().label("Description").required(),
  })

  const methods = useForm<PeriodeSalaryListSchema>({
    defaultValues,
    resolver: yupResolver(validationSchema),
  });

  const onSubmitPeriodeSalary = (value: PeriodeSalaryListSchema) => {
    return new Promise<void>((resolve) => {
      toast.promise(api.post("/payroll-periode/save", value), {
        loading: "Loading...",
        success: (res) => res?.data?.message,
        error: (err) => err?.response?.data?.message
      })
      .then(() => {
        props?.refetch?.()
        props?.onHide?.()
      })
      .catch(() => props?.refetch?.())
      .finally(resolve)
    })
  }

  useEffect(() => {
    if (!props?.data?.payroll_periode_id) methods?.reset({ payroll_periode_name: "", description: "" })
    if (props?.data?.payroll_periode_id) methods?.reset(props?.data)

    // eslint-disable-next-line
  }, [props?.data, methods.reset]);

  return (
    <Modal
      isOpen={props?.show}
      title={`${props?.data?.payroll_periode_id ? "UPDATE" : "CREATE"} PERIODE SALARY`}
      size="md"
      closeModal={props?.onHide}
    >
      <form onSubmit={methods.handleSubmit(onSubmitPeriodeSalary)}>
        <Modal.Body>
          <table className="table">
            <tbody>
              <Controller
                control={methods?.control}
                name="payroll_periode_name"
                render={({ field, fieldState }) => 
                  <tr>
                    <td><Label text="PERIODE NAME" error={Boolean(fieldState.error)} /></td>
                    <td><Input {...field} placeholder="Input Name" value={field.value ?? ""} error={fieldState.error?.message} /></td>
                  </tr>
                }
              />
              <Controller
                control={methods?.control}
                name="description"
                render={({ field, fieldState }) => 
                  <tr>
                    <td><Label text="DESCRIPTION" error={Boolean(fieldState.error)} /></td>
                    <td><Input {...field} placeholder="Input Description" value={field.value ?? ""} error={fieldState.error?.message} /></td>
                  </tr>
                }
              />
            </tbody>
          </table>
        </Modal.Body>

        <Modal.Footer className="text-end">
          <Button type="submit" color="primary" loading={methods.formState.isSubmitting ? "true" : undefined}>SAVE</Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}