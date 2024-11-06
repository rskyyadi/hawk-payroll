// React
import { Fragment, useContext } from "react"

// Components
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react"
import { Button } from "@/components"
import { ButtonSection } from ".."
import { Cash } from "./components"

// Contexts
import { PaymentContext } from "../../contexts"
import { Context } from "./Context"

// Form
import { Controller, FormProvider, useFieldArray, useForm, useFormContext, useWatch } from "react-hook-form"

// Icons
import { TbDownload, TbWallet } from "react-icons/tb"

// Third-Party Libraries
import moment from "moment"
import toast from "react-hot-toast"
import { NumericFormat } from "react-number-format"

// Types
import type { ErrorFetch, SuccessFetch } from "@/types"
import type { FormType, ProductDetailType, SellerType, VendorType } from "../../types"
import type { PaymentFormType } from "./types"

// Utils
import { convertNumber, useApi, useHandleAuth, useToggle } from "@/utils"
import { getTotal, sumOrder } from "../../utils"
import { insufficient, sumAmount } from "./utils"

export function Payment(): JSX.Element {
  // Hooks
  const context = useContext(PaymentContext)
  const { isActive, toggle } = useToggle(false)

  // Form
  const { getValues } = useFormContext<FormType>()

  return (
    <Fragment>
      <button
        type="button"
        onClick={() => {
          if (!context.customer) {
            return toast.error("No customer selected")
          }

          if (!getValues("detail").length) {
            return toast.error("Order is empty")
          }

          toggle()
        }}
      >
        <ButtonSection
          icon={TbWallet}
          label="Payment"
        />
      </button>

      {isActive && <FormSection toggle={toggle} />}
    </Fragment>
  )
}

function FormSection(params: { toggle: () => void }): JSX.Element {
  // Form
  const { getValues } = useFormContext<FormType>()
  const detail = getValues("detail")
  const sum = sumOrder(detail)
  const defaultValues: PaymentFormType = {
    totalPaid: 0,
    card: [
      {
        amount: 0,
        autorisation_code: "",
        card_name: "",
        card_number: "",
        name_on_card: "",
        note: "",
        trx: 2,
        label: "Cash"
      },
      {
        amount: 0,
        autorisation_code: "",
        card_name: "",
        card_number: "",
        name_on_card: "",
        note: "",
        trx: 3,
        label: "Credit Card"
      },
      {
        amount: 0,
        autorisation_code: "",
        card_name: "",
        card_number: "",
        name_on_card: "",
        note: "",
        trx: 4,
        label: "Debit Card"
      },
      {
        amount: 0,
        autorisation_code: "",
        card_name: "",
        card_number: "",
        name_on_card: "",
        note: "",
        trx: 5,
        label: "Qris"
      },
      {
        amount: 0,
        autorisation_code: "",
        card_name: "",
        card_number: "",
        name_on_card: "",
        note: "",
        trx: 6,
        label: "E-Money"
      },
      {
        amount: 0,
        autorisation_code: "",
        card_name: "",
        card_number: "",
        name_on_card: "",
        note: "",
        trx: 7,
        label: "Voucher"
      },
    ]
  }
  const methods = useForm<PaymentFormType>({
    defaultValues
  })
  const { fields, update } = useFieldArray({
    control: methods.control,
    name: "card"
  })

  return (
    <Dialog
      open
      as="div"
      className="relative z-10 focus:outline-none"
      onClose={params.toggle}
    >
      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-center justify-center">
          <DialogPanel
            transition
            className="w-full max-w-[80dvw] min-h-[75dvh] bg-[#4d4d4d] opacity-95 p-6 backdrop-blur-2xl duration-300 ease-out data-[closed]:transform-[scale(95%)] data-[closed]:opacity-0"
          >
            <DialogTitle className="text-base/7 font-bold text-white text-4xl flex items-center gap-3">
              <TbWallet /> PAYMENT
            </DialogTitle>

            <FormProvider {...methods}>
              <section className="h-max grid lg:grid-cols-7 lg:divide-x text-white">
                <div className="p-3 lg:col-span-4">
                  <table className="table">
                    <tbody>
                      <tr className="text-3xl font-bold border-0">
                        <td>TOTAL</td>
                        <td className="h-[1px]">:</td>
                        <td className="text-right">{convertNumber(sum.total).intoCurrency}</td>
                      </tr>

                      {fields.map((item, key) => (
                        <tr key={key}>
                          <td>{item.label}</td>
                          <td className="h-[1px]">:</td>

                          <td className="text-right">
                            <div className="join w-fit">
                              <Controller
                                name={`card.${key}.amount`}
                                control={methods.control}
                                render={({ field }) => (
                                  <NumericFormat
                                    thousandSeparator
                                    className="input input-sm text-black join-item"
                                    value={field.value}
                                    getInputRef={field.ref}
                                    onValueChange={res => {
                                      if (methods.getValues("totalPaid")) {
                                        methods.setValue("totalPaid", 0)
                                      }

                                      field.onChange(res.floatValue ?? 0)
                                    }}
                                  />
                                )}
                              />

                              <Context.Provider
                                value={{
                                  index: key,
                                  onSuccess: (value) => {
                                    update(key, {
                                      ...methods.getValues(`card.${key}`),
                                      ...value
                                    })
                                  }
                                }}
                              >
                                <Cash />
                              </Context.Provider>
                            </div>
                          </td>
                        </tr>
                      ))}

                      <tr className="text-3xl font-bold border-0">
                        <td>PAID</td>
                        <td className="h-[1px]">:</td>
                        <Paid />
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="p-3 lg:col-span-3 flex flex-col gap-5">
                  <Balance amount={sum.total} />
                  <Exchange amount={sum.total} />

                  <section className="flex justify-end gap-3">
                    <Button
                      type="button"
                      className="bg-white"
                      onClick={params.toggle}
                    >
                      Cancel
                    </Button>

                    <Save
                      detail={getValues("detail")}
                      seller={getValues("seller")}
                      vendor={getValues("vendor")}
                      toggle={params.toggle}
                    />
                  </section>
                </div>
              </section>
            </FormProvider>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  )
}

function Balance(params: {
  amount: number
}): JSX.Element {
  // Form
  const { control, setValue } = useFormContext<PaymentFormType>()
  const card = useWatch({
    control,
    name: "card"
  })
  const totalPaid = useWatch({
    control,
    name: "totalPaid"
  })

  // Vars
  const amount = sumAmount(card)

  return (
    <Fragment>
      <div className="text-primary text-5xl font-bold">BALANCE</div>
      <div className="text-white text-5xl font-bold">{totalPaid ? 0 : convertNumber(params.amount - amount).intoCurrency}</div>

      <section className="flex items-center gap-5">
        <div className="text-primary text-5xl font-bold">EXCHANGE</div>

        <Button
          color="success"
          onClick={() => {
            if (amount < params.amount) {
              return insufficient()
            }

            setValue("totalPaid", amount)
          }}
        >
          <TbDownload size={24} />
        </Button>
      </section>
    </Fragment>
  )
}

function Exchange(params: {
  amount: number
}): JSX.Element {
  // Form
  const { control } = useFormContext<PaymentFormType>()
  const totalPaid = useWatch({
    control,
    name: "totalPaid"
  })

  return <div className="text-white text-5xl font-bold">{totalPaid ? convertNumber(totalPaid - params.amount).intoCurrency : 0}</div>
}

function Paid(): JSX.Element {
  // Form
  const { control } = useFormContext<PaymentFormType>()
  const card = useWatch({
    control,
    name: "card"
  })

  // Vars
  const amount = sumAmount(card)

  return <td className="text-right">{convertNumber(amount).intoCurrency}</td>
}

function Save(params: {
  detail: ProductDetailType[]
  seller: SellerType[]
  toggle: () => void
  vendor: VendorType[]
}): JSX.Element {
  // Hooks
  const api = useApi()
  const context = useContext(PaymentContext)
  const { userTokenData } = useHandleAuth()
  const userToken = userTokenData()

  // Form
  const sum = sumOrder(params.detail)
  const { control, handleSubmit } = useFormContext<PaymentFormType>()
  const totalPaid = useWatch({
    control,
    name: "totalPaid"
  })
  const onSubmit = (value: PaymentFormType): Promise<void> => {
    // Vars
    const today: string = moment().format("YYYY-MM-DD")
    const sumDetail = params.detail.reduce((acc, item) => acc + getTotal(item.price, item.qty, item.discount_value, item.tax_rate), 0)
    const sumCard = value.card.reduce((acc, item) => acc + item.amount, 0)

    return new Promise<void>((resolve) => {
      if (sumDetail > sumCard) {
        return insufficient()
      }

      toast.promise(
        api.post(
          "/invoice/shop",
          {
            invoice: {
              sales_order_id: 0,
              trx_code: context.code,
              customer_id: context.customer?.customer_id,
              promise_date: today,
              location_id: userToken!.location_id,
              address: context.customer?.address,
              memo: "pos transaction",
              transaction_date: today,
              referensi: context.code,
              delivery_no: 1,
              freight: 0,
              invoice_detail: params.detail.map(item => {
                return {
                  quantity_invoice: item.qty,
                  product_id: item.product_id,
                  product_sku_id: item.product_sku_id,
                  price_invoice: item.price,
                  discount: item.discount_value,
                  total: getTotal(item.price, item.qty, item.discount_value, item.tax_rate),
                  tax_id: item.tax_id
                }
              })
            },
            payment: {
              coa_id: 0,
              deposit_amount: 0,
              payment_amount: sum.total,
              cash_amount: value.card[0].amount,
              credit_card_amount: value.card[1].amount,
              debet_card_amount: value.card[2].amount,
              qris_amount: value.card[3].amount,
              emoney_amount: value.card[4].amount,
              evoucher_amount: value.card[5].amount,
              paid: sumCard,
              exchange: sumCard - sumDetail
            },
            paymentcard: {
              card: value.card
            },
            seller: {
              seller: params.seller.filter(item => {
                return item.employee_id !== ""
              }).map((item, key) => {
                return {
                  ...item,
                  total_invoice: sum.total,
                  sales_person: key + 1
                }
              })
            },
            vendor: {
              vendor: params.vendor.filter(item => {
                return item.vendor_id !== ""
              }).map(item => {
                return {
                  ...item,
                  total_invoice: sum.total
                }
              })
            }
          }
        ),
        {
          loading: "Loading...",
          error: (err: ErrorFetch<{ message: string }>) => err.response.data.message,
          success: (res: SuccessFetch<{ message: string }>) => res.data.message
        }
      ).then(() => {
        params.toggle()
        context.onSuccess()
      }).catch(() => {
      }).finally(() => {
        resolve()
      })
    })
  }

  return (
    <Button
      type="button"
      color="primary"
      className="disabled:!bg-gray-300"
      onClick={handleSubmit(onSubmit)}
      disabled={!totalPaid}
    >
      Save
    </Button>
  )
}