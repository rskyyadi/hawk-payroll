// React
import { Fragment, useState } from "react"

// Components
import { Button, ErrorText, Modal, RightLayout, RowList, Select } from "@/components"
import { AddSalesPerson, AddVendor, ButtonSection, NewCustomer, Payment, ProductDetail, ProductForm, QuickFind } from "./components"

// Contexts
import { DetailContext, ModalContext, PaymentContext, ProductListProvider } from "./contexts"

// Form
import { Controller, FormProvider, useFieldArray, useForm, useFormContext } from "react-hook-form"
import { ErrorMessage } from "@hookform/error-message"
import { yupResolver } from "@hookform/resolvers/yup"

// Icons
import { TbBook2, TbCalendarMonth, TbCashBanknote, TbEdit, TbInfoCircle, TbLogout, TbMail, TbPrinter, TbSettings, TbShoppingCart, TbShoppingCartCancel, TbTrash } from "react-icons/tb"

// Third-Party Libraries
import toast from "react-hot-toast"
import { Link } from "react-router-dom"

// Types
import type { IconType } from "react-icons"
import type { SuccessFetch } from "@/types"
import type { CustomerType, ListType, FormType } from "./types"

// Utils
import { convertNumber, useApi, useHandleAuth } from "@/utils"
import { type FormType as CustomerFormType, getAddress, useCodeInvoice, validationSchema, sumOrder, resetAlert, useEmployee, useVendor, checkStock } from "./utils"

export default function RecordSale(): JSX.Element {
  // Vars
  const menuList: ListType[] = [
    {
      icon: TbBook2,
      label: "Register Sales"
    },
    {
      icon: TbCalendarMonth,
      label: "Task Activity"
    },
    {
      icon: TbInfoCircle,
      label: "Detail Information"
    },
    {
      icon: TbPrinter,
      label: "Print Document"
    },
    {
      icon: TbMail,
      label: "Email Document"
    },
    {
      icon: TbTrash,
      label: "Delete Document"
    },
    {
      icon: TbSettings,
      label: "Setup Hawk POS"
    }
  ]

  // Hooks
  const api = useApi()
  const [customer, setCustomer] = useState<null | CustomerType>(null)
  const { userTokenData } = useHandleAuth()
  const userToken = userTokenData()
  const { code } = useCodeInvoice(userToken!.location_id!)

  // Form
  const defaultValues: FormType = {
    detail: [],
    seller: [
      { employee_id: "" },
      { employee_id: "" }
    ],
    vendor: [
      { vendor_id: "" },
      { vendor_id: "" }
    ]
  }
  const methods = useForm<FormType>({
    defaultValues
  })
  const control = methods.control
  const reset = methods.reset
  const { fields, append, remove, update } = useFieldArray({
    control,
    name: "detail"
  })

  // Vars
  const sum = sumOrder(fields)
  const accList: {
    label: string
    amount: number
  }[] = [
    {
      amount: sum.price,
      label: "Total Amount"
    },
    {
      amount: sum.discount,
      label: "Disc Amount"
    },
    {
      amount: sum.tax,
      label: "Tax"
    },
    {
      amount: 0,
      label: "Payment"
    },
    {
      amount: 0,
      label: "Balance"
    },
  ]
  
  // Functions
  const resetTransaction = () => {
    setCustomer(null)
    reset()
  }

  return (
    <section className="min-h-svh flex flex-col">
      <div className="grow drawer drawer-end lg:drawer-open h-full divide-x">
        <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

        <FormProvider {...methods}>
          <div className="drawer-content overflow-auto flex flex-col">
            <div className="bg-[#4d4d4d] p-3 flex justify-between items-center">
              <FindCustomer onSuccess={setCustomer} />

              <section className="flex gap-3">
                <Status />
                <NewCustomer onSuccess={setCustomer} />

                <label htmlFor="my-drawer-2" aria-label="open sidebar" className="btn btn-square btn-ghost lg:hidden">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="white"
                    viewBox="0 0 24 24"
                    className="inline-block h-6 w-6 stroke-current">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      color="white"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                </label>
              </section>
            </div>

            <div className="bg-[#4d4d4d] p-3 flex gap-3">
              <section className="grow flex flex-col gap-2">
                <section className="text-white flex gap-8">
                  <section>
                    <div className="text-xl">INVOICE ID#</div>
                    <div className="text-lg">{code?.next_code}</div>
                  </section>

                  <section>
                    <div className="text-xl">SALES PERSON</div>
                    <div className="text-lg">{userToken ? userToken?.employee_name: ""}</div>
                  </section>

                  <section>
                    <div className="text-xl">CUSTOMER</div>
                    <div className="text-lg">{customer?.customer_name ?? "-"}</div>
                  </section>
                </section>

                <ProductListProvider>
                  <ProductForm
                    isDisabled={!customer}
                    onSuccess={async (value) => {
                      // Vars
                      const findIndex = fields.findIndex(item => item.product_id === value.product_id)

                      if (findIndex !== -1) {
                        // Vars
                        const data = fields.find(item => item.product_id === value.product_id)!
                        const qty: number = (data.qty ?? 0) + value.qty

                        return checkStock(
                          api,
                          value.product_id,
                          qty,
                          userToken!.location_id!
                        ).then(() => {
                          update(findIndex, {
                            ...data,
                            qty
                          })
                        })
                      }

                      checkStock(
                        api,
                        value.product_id,
                        value.qty,
                        userToken!.location_id!
                      ).then(() => {
                        append(value)
                      })
                    }}
                  />
                </ProductListProvider>
              </section>

              <div className="min-w-[100px] text-white">
                <div className="font-bold text-xl">Total</div>
                <div className="text-2xl">{convertNumber(sum.total).intoCurrency}</div>
              </div>
            </div>

            <section className="grow border">
              <table className="table">
                <thead>
                  <tr className="text-center">
                    <th>No</th>
                    <th>Item Code</th>
                    <th>SKU</th>
                    <th>Description</th>
                    <th>Qty</th>
                    <th>Unit</th>
                    <th>Price</th>
                    <th>Discount</th>
                    <th>Tax</th>
                    <th>Total</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {fields.map((item, key) => (
                    <Fragment key={`${item.id}`}>
                      <PaymentContext.Provider
                        value={{
                          customer,
                          code: code?.next_code ?? "",
                          onSuccess: resetTransaction
                        }}
                      >
                        <DetailContext.Provider
                          value={{
                            data: item,
                            index: key + 1,
                            onDelete: () => remove(key),
                            onUpdate: (value) => {
                              checkStock(
                                api,
                                value.product_id,
                                value.qty,
                                userToken!.location_id!
                              ).then(async () => {
                                update(key, value)
                              })
                            }
                          }}
                        >
                          <ProductDetail />
                        </DetailContext.Provider>
                      </PaymentContext.Provider>
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </section>

            <section className="p-3 flex gap-5">
              <section className="grow">
                <table>
                  <tbody className="text-sm">
                    <SalesPerson />
                    <Guide />
                    <Driver />
                  </tbody>
                </table>
              </section>

              {accList.map((item, key) => (
                <section
                  key={key}
                  className="min-w-[100px] flex flex-col justify-center text-center"
                >
                  <div className="text-xl">{item.label}</div>
                  <div className="text-xl font-bold text-error">{convertNumber(item.amount).intoCurrency}</div>
                </section>
              ))}
            </section>
          </div>

          <div className="drawer-side !h-full">
            <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>

            <RightLayout>
              <section className="grid grid-cols-2 gap-2">
                <ButtonSection
                  icon={TbEdit}
                  label="New Document"
                  onClick={() => resetAlert().then(resetTransaction)}
                />

                <PaymentContext.Provider
                  value={{
                    customer,
                    code: code?.next_code ?? "",
                    onSuccess: resetTransaction
                  }}
                >
                  <Payment />
                </PaymentContext.Provider>

                <QuickFind />

                {menuList.map((item, key) => (
                  <ButtonSection
                    key={key}
                    {...item}
                  />
                ))}

                <section className="col-span-2">
                  <Link to="/">
                    <ButtonSection
                      icon={TbLogout}
                      label="Exit to Home"
                    />
                  </Link>
                </section>
              </section>
            </RightLayout>
          </div>
        </FormProvider>
      </div>
    </section>
  )
}

function Driver(): JSX.Element {
  // Hooks
  const { data, isLoading, refetch } = useVendor("Driver")

  // Form
  const { control } = useFormContext<FormType>()

  return (
    <ModalContext.Provider value={{ refetch }}>
      <tr>
        <td className="text-right">Driver:</td>
        <td className="px-2">
          <section className="join items-center gap-3">
            <Controller
              name={`vendor.1.vendor_id`}
              control={control}
              render={({ field }) => (
                <Select
                  className="w-[160px]"
                  controlClass="!py-0 h-[20px]"
                  placeholder="Select Driver"
                  options={data}
                  isLoading={isLoading}
                  value={data.find(item => item.value === field.value)}
                  onChange={res => {
                    if (res) {
                      field.onChange(res.value)
                    }
                  }}
                />
              )}
            />

            <AddVendor />
          </section>
        </td>
      </tr>
    </ModalContext.Provider>
  )
}

function FindCustomer(params: { onSuccess: (customer: CustomerType) => void }): JSX.Element {
  // Types
  interface DataType {
    address: string
    country_name: string
    customer_id: number
    customer_name: string
    handphone: string
    price_level_name: string
  }

  // Hooks
  const api = useApi()
  const [data, setData] = useState<DataType | null>(null)

  // Functions
  const toggle = (): void => {
    setData(null)
  }

  // Form
  const defaultValues: CustomerFormType = {
    handphone: ""
  }
  const { control, formState, handleSubmit, reset } = useForm<CustomerFormType>({
    defaultValues,
    resolver: yupResolver(validationSchema)
  })
  const onSubmit = (value: CustomerFormType): Promise<void> => {
    return new Promise<void>((resolve) => {
      toast.promise(
        api.post(`/customer?handphone=${value.handphone}`),
        {
          loading: "Loading...",
          success: (res) => res.data.message,
          error: (err) => err.response.data.message ?? err.response.message
        }
      ).then((res: SuccessFetch<{
        payload: {
          address: string
          country_name: string
          customer_id: number
          customer_name: string
          handphone: string
          price_level_name: string
          province_name: string
          regency_name: string
          subdistrict_name: string
          village_name: string
        }
      }>) => {
        // Vars
        const item = res.data.payload
  
        reset()
        setData({
          country_name: item.country_name,
          customer_id: item.customer_id,
          customer_name: item.customer_name,
          handphone: item.handphone,
          price_level_name: item.price_level_name,
          address: getAddress({
            address: item.address,
            province_name: item.province_name,
            regency_name: item.regency_name,
            subdistrict_name: item.subdistrict_name,
            village_name: item.village_name
          })
        })
      }).catch(() => {
      }).finally(() => {
        resolve()
      })
    })
  }

  return (
    <Fragment>
      <form onSubmit={handleSubmit(onSubmit)}>
        <section className="join">
          <Controller
            name="handphone"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                className="input join-item"
                placeholder="Mobile Number"
              />
            )}
          />

          <button
            type="submit"
            className="btn btn-primary join-item"
          >
            FIND
          </button>
        </section>

        <ErrorMessage
          name="handphone"
          errors={formState.errors}
          render={({ message }) => <ErrorText text={message} />}
        />
      </form>

      {data && (
        <Modal
          isOpen
          title="CUSTOMER"
          closeModal={toggle}
        >
          <Modal.Body>
            <table className="table border-none">
              <tbody>
                <RowList
                  label="NAME"
                  value={data.customer_name}
                />

                <RowList
                  label="MOBILE"
                  value={data.handphone}
                />

                <RowList
                  label="COUNTRY"
                  value={data.country_name}
                />

                <RowList
                  label="ADDRESS"
                  value={data.address}
                />
              </tbody>
            </table>
          </Modal.Body>

          <Modal.Footer>
            <Button
              color="primary"
              loading={formState.isSubmitting ? "true" : undefined}
              onClick={() => {
                toggle()

                params.onSuccess({
                  address: data.address,
                  customer_id: data.customer_id,
                  customer_name: data.customer_name,
                  price_level_name: data.price_level_name
                })
              }}
            >
              SUBMIT
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </Fragment>
  )
}

function Guide(): JSX.Element {
  // Hooks
  const { data, isLoading, refetch } = useVendor("Guide")

  // Form
  const { control } = useFormContext<FormType>()

  return (
    <ModalContext.Provider value={{ refetch }}>
      <tr>
        <td className="text-right">Guide:</td>
        <td className="px-2">
          <section className="join items-center gap-3">
            <Controller
              name={`vendor.0.vendor_id`}
              control={control}
              render={({ field }) => (
                <Select
                  className="w-[160px]"
                  controlClass="!py-0 h-[20px]"
                  placeholder="Select Guide"
                  options={data}
                  isLoading={isLoading}
                  value={data.find(item => item.value === field.value)}
                  onChange={res => {
                    if (res) {
                      field.onChange(res.value)
                    }
                  }}
                />
              )}
            />

            <AddVendor />
          </section>
        </td>
      </tr>
    </ModalContext.Provider>
  )
}

function SalesPerson(): JSX.Element {
  // Hooks
  const { data, isLoading, refetch } = useEmployee()

  // Form
  const { control } = useFormContext<FormType>()
  const { fields } = useFieldArray({
    control,
    name: "seller"
  })

  return (
    <ModalContext.Provider value={{ refetch }}>
      {fields.map((item, key) => (
        <tr key={item.id}>
          <td className="text-right">Sales Person {key + 1}:</td>
          <td className="px-2">
            <section className="join items-center gap-3">
              <Controller
                name={`seller.${key}.employee_id`}
                control={control}
                render={({ field }) => (
                  <Select
                    className="w-[160px]"
                    controlClass="!py-0 h-[20px]"
                    placeholder="Select Employee"
                    options={data}
                    isLoading={isLoading}
                    value={data.find(item => item.value === field.value)}
                    onChange={res => {
                      if (res) {
                        field.onChange(res.value)
                      }
                    }}
                  />
                )}
              />

              <AddSalesPerson />
            </section>
          </td>
        </tr>
      ))}
    </ModalContext.Provider>
  )
}

function Status(): JSX.Element {
  // Hooks
  const [status, setStatus] = useState<number>(0)

  // Vars
  const statusList: {
    [key: string]: {
      color: string
      icon: IconType
    }
  } = {
    0: {
      icon: TbShoppingCart,
      color: "bg-success"
    },
    1: {
      icon: TbShoppingCartCancel,
      color: "bg-blue-400"
    },
    2: {
      icon: TbCashBanknote,
      color: "bg-error"
    },
  }
  const Icon = statusList[status].icon

  return (
    <Button
      color="ghost"
      className={statusList[status].color}
      onClick={() => {
        toast.success("Transaction status has been changed")

        if (status === 2) {
          return setStatus(0)
        }

        setStatus(prev => prev + 1)
      }}
    >
      <Icon />
    </Button>
  )
}