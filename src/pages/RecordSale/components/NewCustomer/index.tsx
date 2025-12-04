// React
import { Fragment, useEffect } from "react"

// Components
import { Button, Input, Label, Modal, Select } from "@/components"

// Form
import { Controller, FormProvider, useForm, useFormContext, useWatch } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"

// Third-Party Libraries
import toast from "react-hot-toast"

// Types
import type { SuccessFetch } from "@/types"
import type { CustomerType } from "../../types"

// Utils
import { useApi, useHandleAuth, useLocation, useToggle } from "@/utils"
import { type FormType, useCountryList, useProvinceList, validationSchema } from "./utils"

export function NewCustomer(params: { onSuccess: (customer: CustomerType) => void }): JSX.Element {
  // Hooks
  const { isActive, toggle } = useToggle(false)

  return (
    <Fragment>
      <Button
        color="primary"
        onClick={toggle}
      >
        NEW CUSTOMER
      </Button>

      {isActive && (
        <ModalSection
          onSuccess={params.onSuccess}
          toggle={toggle}
        />
      )}
    </Fragment>
  )
}

function ModalSection(params: {
  onSuccess: (customer: CustomerType) => void
  toggle: () => void
}): JSX.Element {
  // Hooks
  const api = useApi()

  const { data: locationList, isLoading: isLoadingLocation } = useLocation()
  const { userTokenData } = useHandleAuth()
  const userToken = userTokenData()

  // Form
  const defaultValues: FormType = {
    address: "",
    email: "",
    country_id: "",
    province_id: "",
    customer_name: "",
    handphone: "",
    location_id: userToken!.location_id?.toString() || ""
  }
  const onSubmit = (value: FormType): Promise<void> => {
    return new Promise<void>((resolve) => {
      toast.promise(
        api.post(
          "/customershop",
          value
        ),
        {
          loading: "Loading...",
          error: (err) => err.response.data?.message ?? err.response.message,
          success: (res: SuccessFetch<{
            message: string
            payload: {
              customer_id: number
              customer_name: string
              price_level_name: string
            }
          }>) => res.data.message
        }
      ).then(res => {
        // Vars
        const payload = res.data.payload

        params.onSuccess({
          address: value.address,
          customer_id: payload.customer_id,
          customer_name: payload.customer_name,
          price_level_name: payload.price_level_name
        })

        params.toggle()
      }).catch(() => {
      }).finally(() => {
        resolve()
      })
    })
  }
  const methods = useForm<FormType>({
    defaultValues,
    resolver: yupResolver(validationSchema)
  })

  return (
    <Modal
      isOpen
      title="CUSTOMER"
      closeModal={params.toggle}
    >
      <Modal.Body>
        <table className="table border-none">
          <tbody>
            <Controller
              name="customer_name"
              control={methods.control}
              render={({ field, fieldState }) => (
                <tr>
                  <td>
                    <Label
                      text="NAME"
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
              name="handphone"
              control={methods.control}
              render={({ field, fieldState }) => (
                <tr>
                  <td>
                    <Label
                      text="MOBILE"
                      error={Boolean(fieldState.error)}
                    />
                  </td>

                  <td>
                    <Input
                      {...field}
                      type="number"
                      error={fieldState.error?.message}
                    />
                  </td>
                </tr>
              )}
            />

            <Controller
              name="email"
              control={methods.control}
              render={({ field, fieldState }) => (
                <tr>
                  <td>
                    <Label
                      text="EMAIL"
                      error={Boolean(fieldState.error)}
                    />
                  </td>

                  <td>
                    <Input
                      {...field}
                      type="email"
                      error={fieldState.error?.message}
                    />
                  </td>
                </tr>
              )}
            />

            <FormProvider {...methods}>
              <Country />
            </FormProvider>

            <FormProvider {...methods}>
              <Province />
            </FormProvider>

            <Controller
              name="address"
              control={methods.control}
              render={({ field, fieldState }) => (
                <tr>
                  <td>
                    <Label
                      text="ADDRESS"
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
              name="location_id"
              control={methods.control}
              render={({ field, fieldState }) => (
                <tr>
                  <td>
                    <Label
                      text="LOCATION"
                      error={Boolean(fieldState.error)}
                    />
                  </td>

                  <td>
                    <Select
                      options={locationList}
                      value={locationList.find((item) => item.value.toString() === field.value) ?? null}
                      onChange={(res) => {
                        if (res) {
                          field.onChange(res.value)
                        }
                      }}
                      isLoading={isLoadingLocation}
                    />
                  </td>
                </tr>
              )}
            />
          </tbody>
        </table>
      </Modal.Body>

      <Modal.Footer>
        <Button
          color="primary"
          loading={methods.formState.isSubmitting ? "true" : undefined}
          onClick={methods.handleSubmit(onSubmit)}
        >
          SUBMIT
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

function Country(): JSX.Element {
  // Hooks
  const { data, isLoading } = useCountryList()

  // Form
  const { control } = useFormContext<FormType>()

  return (
    <Controller
      name="country_id"
      control={control}
      render={({ field, fieldState }) => (
        <tr>
          <td>
            <Label
              text="COUNTRY"
              error={Boolean(fieldState.error)}
            />
          </td>

          <td>
            <Select
              placeholder="Select Country"
              error={fieldState.error?.message}
              isLoading={isLoading}
              options={data}
              value={data.find(item => item.value === field.value)}
              onChange={res => {
                if (res) {
                  field.onChange(res.value)
                }
              }}
            />
          </td>
        </tr>
      )}
    />
  )
}

function Province(): JSX.Element {
  // Hooks

  // Form
  const { control } = useFormContext<FormType>()

  const country_id = useWatch({
    control,
    name: "country_id"
  })
  const { data, isLoading, refetch } = useProvinceList()

  useEffect(() => {
    refetch(country_id)
    // eslint-disable-next-line
  }, [country_id])

  return (
    <Controller
      name="province_id"
      control={control}
      render={({ field, fieldState }) => (
        <tr>
          <td>
            <Label
              text="PROVINCE"
              error={Boolean(fieldState.error)}
            />
          </td>

          <td>
            <Select
              placeholder="Select Province"
              error={fieldState.error?.message}
              isLoading={isLoading}
              options={data}
              value={data.find(item => item.value === field.value)}
              onChange={res => {
                if (res) {
                  field.onChange(res.value)
                }
              }}
            />
          </td>
        </tr>
      )}
    />
  )
}