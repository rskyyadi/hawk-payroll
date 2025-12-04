// React
import { Fragment, useContext } from "react"

// Components
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react"
import { Loading, Modal, Select } from "@/components"

// Contexts
import { DomainContext } from "@/contexts"
import { PaymentContext, ProductListContext } from "../../contexts"

// Form
import { Controller, FormProvider, useForm, useFormContext } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"

// Icons
import { FaBarcode } from "react-icons/fa6"

// Third-Party Libraries
import toast from "react-hot-toast"
import { NumericFormat } from "react-number-format"

// Types
import type { ProductDetailType, ProductListType } from "../../types"

// Utils
import { convertNumber, useToggle } from "@/utils"
import { type FormType, validationSchema, getPriceByLevel } from "./utils"

export function ProductForm(params: {
  isDisabled?: boolean
  onSuccess: (value: ProductDetailType) => void
}): JSX.Element {
  // Hooks
  const domain = useContext(DomainContext)
  const { customer } = useContext(PaymentContext)
  const { data } = useContext(ProductListContext)

  // Functions
  const isSku = (): boolean => {
    return domain?.setting.barcode_type === 2
  }
  const getDetail = (
    barcode: string,
    product: ProductListType,
    qty: number
  ): void => {
    params.onSuccess({
      qty,
      sku: isSku() ? barcode : "",
      discount_value: product.discount_value,
      price: (product[getPriceByLevel(customer?.price_level_name ?? "")] ?? 0) * product.quantity_unit_sell_convention,
      product_sku_id: isSku() ? (product.product_sku.find(item => item.sku === barcode)?.product_sku_id ?? null) : product.product_sku.length ? product.product_sku[0].product_sku_id : null,
      product_barcode: product.product_barcode,
      product_id: product.product_id,
      product_name: product.product_name,
      quantity_unit_sell_convention: product.quantity_unit_sell_convention,
      tax_id: product.tax_id,
      tax_name: product.tax_name,
      tax_rate: product.tax_rate,
      mr_product_group_name: product.mr_product_group_name,
      unit_sell_measure_name: product.unit_sell_measure_name
    })
  }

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
      const isBarcode: boolean = Boolean(value.product_barcode !== "")
      const barcode = isBarcode ? value.product_barcode : value.name
      const isSku: boolean = domain?.setting.barcode_type === 2
      const product = data.find(item => {
        if (isSku) {
          return item.product_sku.find(item => item.sku === barcode)
        }
        
        return item.value === barcode
      })

      if (!barcode) {
        toast.error("Barcode field is empty")
        return resolve()
      }

      if (!product) {
        toast.error("No Product found")
        return resolve()
      }

      reset()
      resolve()
      getDetail(barcode, product, value.qty)
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className="join gap-1">
        <ProductGrid
          isDisabled={params.isDisabled}
          onSuccess={product => {
            // Vars
            const sku: string = product.product_sku.length ? product.product_sku[0].sku : ""

            getDetail(sku, product, 1)
          }}
        />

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
  )
}

function Product(params: {
  isDisabled?: boolean
}): JSX.Element {
  // Hooks
  const { data } = useContext(ProductListContext)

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
  onSuccess: (product: ProductListType) => void
}): JSX.Element {
  // Hooks
  const { customer } = useContext(PaymentContext)
  const { data } = useContext(ProductListContext)
  const { isActive, toggle } = useToggle(false)

  // Vars
  const tabList = [...new Set(data.map(item => item.mr_product_category_name))]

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
            {!data.length ? (
              <Loading />
            ) : (
              <Fragment>
                <TabGroup>
                  <TabList className="flex gap-3 bg-white sticky top-0 p-3">
                    {tabList.map((name, key) => (
                      <Tab
                        key={key}
                        className="uppercase rounded-full py-1 px-3 text-sm/6 font-semibold outline data-[selected]:bg-gray-900/10 data-[hover]:bg-gray-900/5 data-[selected]:data-[hover]:bg-gray-900/10 data-[focus]:outline-1 data-[focus]:outline-white"
                      >
                        {name}
                      </Tab>
                    ))}
                  </TabList>

                  <TabPanels className="px-3 pb-3">
                    {tabList.map((item, key) => {
                      // Vars
                      const filteredData = data.filter(i => i.mr_product_category_name === item)

                      return (
                        <TabPanel key={key}>
                          <section className="grid lg:grid-cols-6 grid-cols-2 gap-3">
                            {!filteredData.length ? (
                              <Loading />
                            ) : filteredData.map((item, key) => (
                              <button
                                key={key}
                                onClick={() => params.onSuccess(item)}
                              >
                                <div className="w-52 p-1 border cursor-pointer">
                                  <div
                                    className="aspect-square w-full bg-center bg-cover bg-no-repeat bg-slate-200"
                                    style={{ backgroundImage: `url(${item.product_foto})` }}
                                  />

                                  <div className="p-1 text-lg text-left font-bold">
                                    <div>{item.label} (x {item.soh})</div>
                                    <div>IDR {convertNumber(item[getPriceByLevel(customer?.price_level_name ?? "")] ?? 0).intoCurrency}</div>
                                  </div>
                                </div>
                              </button>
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