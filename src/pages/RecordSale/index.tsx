// React
import { Fragment, useState } from "react"

// Components
import { Button, PermissionLink, RightLayout, Select } from "@/components"
import {
  AddSalesPerson,
  AddVendor,
  ButtonSection,
  FindCustomer,
  NewCustomer,
  Payment,
  ProductDetail,
  ProductForm,
  QuickFind
} from "./components"

// Contexts
import {
  DetailContext,
  ModalContext,
  PaymentContext,
  ProductListProvider
} from "./contexts"

// Form
import {
  Controller,
  FormProvider,
  useFieldArray,
  useForm,
  useFormContext,
  useWatch
} from "react-hook-form"

// Icons
import {
  TbBook2,
  TbCalendarMonth,
  TbCashBanknote,
  TbEdit,
  TbInfoCircle,
  TbLogout,
  TbMail,
  TbPrinter,
  TbSettings,
  TbShoppingCart,
  TbShoppingCartCancel,
  TbTrash
} from "react-icons/tb"

// Third-Party Libraries
import moment from "moment"
import toast from "react-hot-toast"
import { Link } from "react-router-dom"

// Types
import { SuccessFetch } from "@/types"
import type { IconType } from "react-icons"
import { ListType as SaleListType } from "../Sale/types"
import type { CustomerType, DetailInvoice, FormType, ListType } from "./types"

// Utils
import { convertNumber, useApi, useHandleAuth, useToggle } from "@/utils"
import { defaultCardValue } from "./components/Payment/utils"
import {
  checkStock,
  getTotal,
  onHold,
  resetAlert,
  submitOrder,
  sumOrder,
  useCodeInvoice,
  useEmployee,
  useVendor
} from "./utils"
import { DetailVendorInvoice } from "./types/DetailVendorInvoice"
import { ListCustomer } from "./components/FindCustomer/ListCustomer"

export default function RecordSale(): JSX.Element {
  // Vars
  const menuList: ListType[] = [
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


  const { code, refetch, setCode } = useCodeInvoice(userToken!.location_id!)

  // Form
  const defaultValues: FormType = {
    detail: [],
    seller: [{ employee_id: "" }, { employee_id: "" }],
    vendor: [{ vendor_id: "" }, { vendor_id: "" }]
  }
  const methods = useForm<FormType>({
    defaultValues
  })
  const control = methods.control
  const reset = methods.reset
  const { fields, append, remove, update, replace } = useFieldArray({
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
      }
    ]

  // Functions
  const resetTransaction = () => {
    setCustomer(null)
    refetch()
    reset()
  }

  const handleClickInvoiceQF = (
    dataInvoice: SaleListType,
    _index: number,
    onComplete?: () => void
  ) => {
    methods.reset(defaultValues)

    const fetchVendor = (): Promise<DetailVendorInvoice> => {
      return new Promise<DetailVendorInvoice>(async (resolve) => {
        return await api.get(
          `/invoice/${dataInvoice.invoice_id}/shop/seller-vendor`
        ).then((res: SuccessFetch<{
          payload: DetailVendorInvoice
        }>) => {
          resolve(res.data.payload)
        }).catch(() => {
          resolve({
            seller: [],
            vendor: []
          })
        })
      })
    }

    Promise.all([
      api.get(
        "/invoice/detailinvoice",
        { params: { invoice_id: dataInvoice.invoice_id } }
      ),
      api.get(
        "/customer/profile",
        { params: { customer_id: dataInvoice.customer.customer_id } }
      ),
      fetchVendor()
    ]).then((values) => {
      // Vars
      const result: SuccessFetch<{ payload: DetailInvoice }> = values[0]
      const customer = values[1].data?.payload?.[0]
      const vendor = values[2]
      const data = result.data.payload

      setCode(dataInvoice.trx_code)

      setCustomer({
        address: data.datainvoice.address,
        customer_id: data.datainvoice.customer_id,
        customer_name: data.datainvoice.customer_name,
        price_level_name: customer?.price_level_name
      })

      replace(
        data?.detailinvoice?.map((inv) => ({
          product_barcode: inv.product_barcode,
          product_id: inv.product_id,
          product_name: inv.product_name,
          quantity_unit_sell_convention: inv.quantity_unit_sell_convention,
          tax_id: inv.tax_id,
          tax_name: inv.tax_name,
          tax_rate: inv.tax_rate,
          unit_sell_measure_name: inv.unit_sell_measure_name,
          mr_product_group_name: "",
          discount_value: inv.discount,
          price: inv.price_invoice,
          qty: inv.quantity_invoice,
          sku: "",
          product_sku_id: inv.product_sku_id
        }))
      )

      vendor?.seller?.forEach((s, index) => {
        methods.setValue(
          `seller.${index}.employee_id`,
          s.employee.employee_id.toString()
        )
      })

      vendor?.vendor?.forEach((v, index) => {
        methods.setValue(
          `vendor.${index}.vendor_id`,
          v.vendor.vendor_id.toString()
        )
      })

      if (onComplete) {
        onComplete()
      }
    })
  }

  return (
    <section className="min-h-svh flex flex-col">
      <div className="grow drawer drawer-end lg:drawer-open h-full divide-x">
        <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

        <FormProvider {...methods}>
          <div className="drawer-content overflow-auto flex flex-col">
            <div className="bg-[#4d4d4d] p-3 flex justify-between items-center">
              <div className="flex gap-2">
                <FindCustomer onSuccess={setCustomer} />
                <ListCustomer onSuccess={setCustomer} />
              </div>

              <section className="flex gap-3">
                <Status
                  customer={customer}
                  code={code}
                  onSuccess={resetTransaction}
                />

                <NewCustomer onSuccess={setCustomer} />

                <label
                  htmlFor="my-drawer-2"
                  aria-label="open sidebar"
                  className="btn btn-square btn-ghost lg:hidden">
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
                    <div className="text-lg">{code}</div>
                  </section>

                  <section>
                    <div className="text-xl">SALES PERSON</div>
                    <div className="text-lg">
                      {userToken ? userToken?.employee_name : ""}
                    </div>
                  </section>

                  <section>
                    <div className="text-xl">CUSTOMER</div>
                    <div className="text-lg">
                      {customer?.customer_name ?? "-"}
                    </div>
                  </section>
                </section>

                <ProductListProvider>
                  <ProductForm
                    isDisabled={!customer}
                    onSuccess={async (value) => {
                      // Vars
                      const findIndex = fields.findIndex(
                        (item) => item.product_id === value.product_id
                      )

                      if (findIndex !== -1) {
                        // Vars
                        const data = fields.find(
                          (item) => item.product_id === value.product_id
                        )!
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
                <div className="text-2xl">
                  {convertNumber(sum.total).intoCurrency}
                </div>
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
                          code: code,
                          onSuccess: resetTransaction
                        }}>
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
                          }}>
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
                  className="min-w-[100px] flex flex-col justify-center text-center">
                  <div className="text-xl">{item.label}</div>
                  <div className="text-xl font-bold text-error">
                    {convertNumber(item.amount).intoCurrency}
                  </div>
                </section>
              ))}
            </section>
          </div>

          <div className="drawer-side !h-full">
            <label
              htmlFor="my-drawer-2"
              aria-label="close sidebar"
              className="drawer-overlay"></label>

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
                    code: code,
                    onSuccess: resetTransaction
                  }}>
                  <Payment />
                </PaymentContext.Provider>

                <QuickFind handleClickInvoice={handleClickInvoiceQF} />

                <PermissionLink
                  to="/register/sale"
                  permission="05"
                >
                  <ButtonSection
                    label="Register Sales"
                    icon={TbBook2}
                  />
                </PermissionLink>

                {menuList.map((item, key) => (
                  <ButtonSection key={key} {...item} />
                ))}

                <section className="col-span-2">
                  <Link to="/">
                    <ButtonSection icon={TbLogout} label="Exit to Home" />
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
                  value={
                    data.find((item) => item.value === field.value) ?? null
                  }
                  onChange={(res) => {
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
                  value={
                    data.find((item) => item.value === field.value) ?? null
                  }
                  onChange={(res) => {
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

  const seller = useWatch({
    control,
    name: "seller"
  })

  const selectedSellerIds = seller?.map(v => v?.employee_id) ?? [];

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
                    options={data.map(opt => ({
                      ...opt,
                      isDisabled:
                        selectedSellerIds.includes(opt.value) && opt.value !== field.value
                    }))}
                    isLoading={isLoading}
                    value={
                      data.find((item) => String(item?.value) === String(field?.value)) ?? null
                    }
                    onChange={(res) => {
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

function Status(params: {
  customer: null | CustomerType
  code: string
  onSuccess: () => void
}): JSX.Element {
  // Hooks
  const api = useApi()
  const { userTokenData } = useHandleAuth()
  const { isActive, setActive } = useToggle(false)

  // Vars
  const today: string = moment().format("YYYY-MM-DD")
  const userToken = userTokenData()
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
    }
  }
  const Icon = statusList[0].icon

  // Form
  const { getValues } = useFormContext<FormType>()

  if (params.customer) {
    return (
      <Button
        color="ghost"
        loading={isActive ? "true" : undefined}
        className={statusList[0].color}
        onClick={async () => {
          // Vars
          const detail = getValues("detail")
          const sum = sumOrder(detail)

          if (!detail.length) {
            return toast.error("No Product selected on order")
          }

          onHold().then(() => {
            setActive(true)

            submitOrder(api, {
              invoice: {
                address: params.customer?.address ?? "",
                approve_status: 1,
                customer_id: params.customer!.customer_id,
                delivery_no: 1,
                freight: 0,
                location_id: userToken!.location_id!,
                memo: "pos transaction",
                promise_date: today,
                referensi: params.code,
                sales_order_id: 0,
                transaction_date: today,
                trx_code: params.code,
                invoice_detail: getValues("detail").map((item) => {
                  return {
                    quantity_invoice: item.qty,
                    product_id: item.product_id,
                    product_sku_id: item.product_sku_id,
                    price_invoice: item.price,
                    discount: item.discount_value,
                    total: getTotal(
                      item.price,
                      item.qty,
                      item.discount_value,
                      0
                    ),
                    tax_id: item.tax_id
                  }
                })
              },
              payment: {
                cash_amount: 0,
                coa_id: 0,
                credit_card_amount: 0,
                debet_card_amount: 0,
                deposit_amount: 0,
                emoney_amount: 0,
                evoucher_amount: 0,
                exchange: 0,
                paid: 0,
                payment_amount: 0,
                qris_amount: 0
              },
              paymentcard: {
                card: defaultCardValue
              },
              seller: {
                seller: getValues("seller")
                  .filter((item) => {
                    return item.employee_id !== ""
                  })
                  .map((item, key) => {
                    return {
                      ...item,
                      total_invoice: sum.total,
                      sales_person: key + 1
                    }
                  })
              },
              vendor: {
                vendor: getValues("vendor")
                  .filter((item) => {
                    return item.vendor_id !== ""
                  })
                  .map((item) => {
                    return {
                      ...item,
                      total_invoice: sum.total
                    }
                  })
              }
            })
              .then(() => {
                params.onSuccess()
              })
              .finally(() => {
                setActive(false)
              })
          })
        }}>
        <Icon />
      </Button>
    )
  }

  return <Fragment />
}
