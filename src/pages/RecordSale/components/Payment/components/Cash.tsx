// React
import { Fragment, useContext } from "react"

// Components
import { Button, Input, Label, Modal } from "@/components"
import { EditButton } from "."

// Contexts
import { Context } from "../Context"

// Form
import { Controller, useForm, useFormContext } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"

// Types
import type { PaymentFormType } from "../types"

// Utils
import { useToggle } from "@/utils"
import { type PaymentDetailType, validationSchema } from "../utils"

export function Cash(): JSX.Element {
  // Hooks
  const { isActive, toggle } = useToggle(false)

  return (
    <Fragment>
      <EditButton onClick={toggle} />
      {isActive && <FormSection toggle={toggle} />}
    </Fragment>
  )
}

function FormSection(params: {
  toggle: () => void
}): JSX.Element {
  // Hooks
  const { index, onSuccess } = useContext(Context)

  // Form
  const { getValues } = useFormContext<PaymentFormType>()
  const values = getValues(`card.${index}`) 
  const defaultValues: PaymentDetailType = {
    autorisation_code: values.autorisation_code,
    card_name: values.card_name,
    card_number: values.card_number,
    name_on_card: values.name_on_card,
    note: values.note
  }
  const { control, handleSubmit } = useForm<PaymentDetailType>({
    defaultValues,
    resolver: yupResolver(validationSchema)
  })
  const onSubmit = (value: PaymentDetailType) => {
    params.toggle()
    onSuccess(value)
  }

  return (
    <Modal
      isOpen
      title="Detail"
      closeModal={params.toggle}
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <Modal.Body>
          <table className="table border-none">
            <tbody>
              <Controller
                name="card_name"
                control={control}
                render={({ field, fieldState }) => (
                  <tr>
                    <td>
                      <Label
                        text="Card Name"
                        error={Boolean(fieldState.error)}
                      />
                    </td>

                    <td>
                      <Input
                        {...field}
                        error={fieldState.error?.message}
                      />
                    </td>
                  </tr>
                )}
              />

              <Controller
                name="name_on_card"
                control={control}
                render={({ field, fieldState }) => (
                  <tr>
                    <td>
                      <Label
                        text="Name on Card"
                        error={Boolean(fieldState.error)}
                      />
                    </td>

                    <td>
                      <Input
                        {...field}
                        error={fieldState.error?.message}
                      />
                    </td>
                  </tr>
                )}
              />

              <Controller
                name="card_number"
                control={control}
                render={({ field, fieldState }) => (
                  <tr>
                    <td>
                      <Label
                        text="Acc / Card Number"
                        error={Boolean(fieldState.error)}
                      />
                    </td>

                    <td>
                      <Input
                        {...field}
                        error={fieldState.error?.message}
                      />
                    </td>
                  </tr>
                )}
              />

              <Controller
                name="autorisation_code"
                control={control}
                render={({ field, fieldState }) => (
                  <tr>
                    <td>
                      <Label
                        text="Authorization Code"
                        error={Boolean(fieldState.error)}
                      />
                    </td>

                    <td>
                      <Input
                        {...field}
                        error={fieldState.error?.message}
                      />
                    </td>
                  </tr>
                )}
              />

              <Controller
                name="note"
                control={control}
                render={({ field, fieldState }) => (
                  <tr>
                    <td>
                      <Label
                        text="Note"
                        error={Boolean(fieldState.error)}
                      />
                    </td>

                    <td>
                      <Input
                        {...field}
                        error={fieldState.error?.message}
                      />
                    </td>
                  </tr>
                )}
              />

            </tbody>
          </table>
        </Modal.Body>

        <Modal.Footer className="flex justify-end gap-3">
          <Button
            type="button"
            color="error"
            onClick={() => {
              params.toggle()

              onSuccess({
                autorisation_code: "",
                card_name: "",
                card_number: "",
                name_on_card: "",
                note: ""
              })
            }}
          >
            RESET
          </Button>

          <Button
            type="submit"
            color="primary"
          >
            SUBMIT
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}