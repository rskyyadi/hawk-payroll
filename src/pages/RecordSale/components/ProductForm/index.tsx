// React
import { Fragment, useContext } from "react"

// Components
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react"
import { Loading, Modal, Select } from "@/components"

// Contexts
import { DomainContext } from "@/contexts"
import { PaymentContext, ProductListContext, ProductListProvider } from "../../contexts"

// Form
import { Controller, FormProvider, useForm, useFormContext } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"

// Icons
import { FaBarcode } from "react-icons/fa6"

// Third-Party Libraries
import toast from "react-hot-toast"
import { NumericFormat } from "react-number-format"

// Types
import type { ErrorFetch, SuccessFetch } from "@/types"
import type { ProductDetailType, Type } from "../../types"

// Utils
import { convertNumber, useApi, useToggle } from "@/utils"
import { type FormType, validationSchema, getPriceByLevel } from "./utils"

// Types
interface FetchType extends Type {
  discount_value?: number
  product_sku: { product_sku_id: number }[]
  selling_distributor_price?: number
  selling_factory_price?: number
  selling_online_price?: number
  selling_price_retail?: number
  selling_special_arrangement_price?: number
  selling_wholesales_price?: number
}

export function ProductForm(params: {
  isDisabled?: boolean
  onSuccess: (value: ProductDetailType) => void
}): JSX.Element {
  // Hooks
  const api = useApi()
  const domain = useContext(DomainContext)
  const { customer } = useContext(PaymentContext)

  // Form
  const defaultValues: FormType = {
    product_barcode: "",
    name: "",
    qty: 1
  }
  const methods = useForm<FormType>({
    defaultValues,
    resolver: yupResolver(validationSchema)
  })
  const { control, formState, handleSubmit, reset } = methods
  const onSubmit = (value: FormType): Promise<void> => {
    return new Promise<void>((resolve) => {
      // Vars
      const barcode = value.product_barcode !== "" ? value.product_barcode : value.name

      if (!value.product_barcode && !value.name) {
        toast.error("Barcode field is empty")
        return resolve()
      }

      toast.promise(
        api.post(
          "/product/sohbycode",
          { product_barcode: barcode }
        ),
        {
          loading: "Loading...",
          error: (err: ErrorFetch<{ message?: string }>) => err.response.data.message ?? err.response.message,
          success: (res: SuccessFetch<{
            message: string
            payload: FetchType
          }>) => {
            return res.data.message
          }
        }
      ).then(res => {
        // Vars
        const payload = res.data.payload

        reset()
        params.onSuccess({
          ...payload,
          sku: domain?.setting.barcode_type === 2 ? barcode : "",
          discount_value: payload.discount_value ?? 0,
          price: (payload[getPriceByLevel(customer?.price_level_name ?? "")] ?? 0) * payload.quantity_unit_sell_convention,
          product_sku_id: payload.product_sku.length ? payload.product_sku[0].product_sku_id : null,
          qty: value.qty,
        })
      }).catch(() => {
      }).finally(() => {
        resolve()
      })
    })
  }

  return (
    <ProductListProvider>
      <form onSubmit={handleSubmit(onSubmit)}>
        <section className="join gap-1">
          <ProductGrid isDisabled={params.isDisabled} />

          <Controller
            name="product_barcode"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                autoComplete="off"
                placeholder="Item Code"
                className="input join-item"
                disabled={params.isDisabled}
                onChange={res => {
                  field.onChange(res.target.value)
                  methods.setValue("name", "")
                }}
              />
            )}
          />

          <FormProvider {...methods}>
            <Product isDisabled={params.isDisabled} />
          </FormProvider>

          <Controller
            name="qty"
            control={control}
            render={({ field }) => (
              <NumericFormat
                thousandSeparator
                autoComplete="off"
                placeholder="Qty"
                className="input join-item"
                disabled={params.isDisabled}
                value={field.value}
                getInputRef={field.ref}
                onValueChange={(res) => field.onChange(res.floatValue ?? 0)}
              />
            )}
          />

          <button
            type="submit"
            className="btn btn-primary join-item"
            disabled={formState.isSubmitting || params.isDisabled}
          >
            SUBMIT
          </button>
        </section>
      </form>
    </ProductListProvider>
  )
}

function Product(params: {
  isDisabled?: boolean
}): JSX.Element {
  // Hooks
  const { data, isLoading } = useContext(ProductListContext)

  // Form
  const { control, getValues, setValue } = useFormContext<FormType>()

  return (
    <Controller
      name="name"
      control={control}
      render={({ field }) => (
        <Select
          className="w-[200px]"
          controlClass="!rounded-none"
          placeholder="Select Product"
          isDisabled={params.isDisabled}
          options={data}
          isLoading={isLoading}
          value={data.find(item => item.value === field.value) ?? null}
          onChange={res => {
            if (res) {
              if (getValues("product_barcode")) {
                setValue("product_barcode", "")                
              }

              field.onChange(res.value)
            }
          }}
        />
      )}
    />
  )
}

function ProductGrid(params: {
  isDisabled?: boolean
}): JSX.Element {
  // Hooks
  const { customer } = useContext(PaymentContext)
  const { data, isLoading } = useContext(ProductListContext)
  const { isActive, toggle } = useToggle(false)

  // Vars
  const tabList = [...new Set(data.map(item => item.mr_product_group_name))]

  return (
    <Fragment>
      <button
        type="button"
        className="btn join-item"
        disabled={params.isDisabled}
        onClick={toggle}
      >
        <FaBarcode size={24} />
      </button>

      {isActive && (
        <Modal
          isOpen
          title="PRODUCT GRID"
          closeModal={toggle}
        >
          <Modal.Body className="!p-0">
            {isLoading || !data.length ? (
              <Loading loading={isLoading} />
            ) : (
              <Fragment>
                <TabGroup>
                  <TabList className="flex gap-3 bg-white sticky top-0 p-3">
                    {tabList.map((name, key) => (
                      <Tab
                        key={key}
                        className="rounded-full py-1 px-3 text-sm/6 font-semibold outline data-[selected]:bg-gray-900/10 data-[hover]:bg-gray-900/5 data-[selected]:data-[hover]:bg-gray-900/10 data-[focus]:outline-1 data-[focus]:outline-white"
                      >
                        {name}
                      </Tab>
                    ))}
                  </TabList>

                  <TabPanels className="px-3 pb-3">
                    {tabList.map((item, key) => {
                      // Vars
                      const filteredData = data.filter(i => i.mr_product_group_name === item)

                      return (
                        <TabPanel key={key}>
                          <section className="flex flex-wrap items-stretch gap-3">
                            {!filteredData.length ? (
                              <Loading />
                            ) : filteredData.map((item, key) => (
                              <div
                                key={key}
                                className="w-52 p-1 border cursor-pointer"
                              >
                                <div
                                  className="aspect-square w-full bg-center bg-cover bg-no-repeat bg-black"
                                  style={{ backgroundImage: `url(${item.product_foto})` }}
                                />

                                <div className="p-1 text-lg font-bold">
                                  <div>{item.label} (x {item.soh})</div>
                                  <div>IDR {convertNumber(item[getPriceByLevel(customer?.price_level_name ?? "")] ?? 0).intoCurrency}</div>
                                </div>
                              </div>
                            ))}
                          </section>
                        </TabPanel>
                      )
                    })}
                  </TabPanels>
                </TabGroup>
              </Fragment>
            )}
          </Modal.Body>
        </Modal>
      )}
    </Fragment>
  )
}