// React
import { Fragment, useState } from "react"

// Components
import { Button, ErrorText, Modal, RightLayout, RowList } from "@/components"
import { ButtonSection, NewCustomer, Payment, ProductDetail, ProductForm } from "./components"

// Contexts
import { DetailContext } from "./contexts"

// Form
import { Controller, useFieldArray, useForm } from "react-hook-form"
import { ErrorMessage } from "@hookform/error-message"
import { yupResolver } from "@hookform/resolvers/yup"

// Icons
import { TbBook2, TbCalendarMonth, TbEdit, TbInfoCircle, TbLogout, TbMail, TbPrinter, TbSearch, TbSettings, TbTrash } from "react-icons/tb"

// Third-Party Libraries
import toast from "react-hot-toast"
import { Link } from "react-router-dom"

// Types
import type { SuccessFetch } from "@/types"
import type { CustomerType, ListType, ProductDetailType } from "./types"

// Utils
import { convertNumber, useApi, useHandleAuth } from "@/utils"
import { type FormType, getAddress, useCodeInvoice, validationSchema, resetAlert } from "./utils"

export default function RecordSale(): JSX.Element {
  // Vars
  const menuList: ListType[] = [
    {
      icon: TbSearch,
      label: "Quick Find"
    },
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
  const [customer, setCustomer] = useState<null | CustomerType>(null)
  const { userTokenData } = useHandleAuth()
  const userToken = userTokenData()
  const { code } = useCodeInvoice(userToken!.location_id!)

  // Types
  interface FormType {
    detail: ProductDetailType[]
  }

  // Form
  const defaultValues: FormType = {
    detail: []
  }
  const { control, reset } = useForm<FormType>({
    defaultValues
  })
  const { fields, append, remove, update } = useFieldArray({
    control,
    name: "detail"
  })

  // Functions
  const sum = fields.reduce((acc, item): {
    price: number
    qty: number
  } => {
    return {
      qty: acc.qty + item.qty,
      price: acc.price + (item.qty * item.selling_price_retail)
    }
  }, {
    price: 0,
    qty: 0
  })

  return (
    <section className="min-h-svh flex flex-col">
      <div className="grow drawer drawer-end lg:drawer-open h-full divide-x">
        <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

        <div className="drawer-content overflow-auto flex flex-col">
          <div className="bg-[#4d4d4d] p-3 flex justify-between items-center">
            <FindCustomer onSuccess={setCustomer} />
            <NewCustomer onSuccess={setCustomer} />
          </div>

          <div className="bg-[#4d4d4d] p-3 flex gap-3">
            <section className="grow flex flex-col gap-2">
              <section className="text-white flex gap-5">
                <section className="text-xl">
                  <div>INVOICE ID#</div>
                  <div>{code?.next_code}</div>
                </section>

                <section className="text-xl">
                  <div>SALES PERSON</div>
                  <div>{userToken ? userToken?.employee_name: ""}</div>
                </section>

                <section className="text-xl">
                  <div>CUSTOMER</div>
                  <div>{customer?.customer_name ?? "-"}</div>
                </section>
              </section>

              <ProductForm
                isDisabled={!Boolean(customer)}
                onSuccess={(value) => {
                  // Vars
                  const findIndex = fields.findIndex(item => item.product_id === value.product_id)

                  if (findIndex !== -1) {
                    // Vars
                    const data = fields.find(item => item.product_id === value.product_id)!

                    return update(findIndex, {
                      ...data,
                      qty: (data.qty ?? 0) + value.qty
                    })
                  }

                  append(value)
                }}
              />
            </section>

            <section className="text-white">
              <div className="font-bold text-xl">Total</div>
              <div className="text-2xl">2,130,000,-</div>
            </section>
          </div>

          <section className="grow border">
            <table className="table">
              <thead>
                <tr className="text-center">
                  <th>No</th>
                  <th>Item Code</th>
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
                    <DetailContext.Provider
                      value={{
                        data: item,
                        index: key + 1,
                        onDelete: () => remove(key),
                        onUpdate: (value) => update(key, value)
                      }}
                    >
                      <ProductDetail />
                    </DetailContext.Provider>
                  </Fragment>
                ))}
              </tbody>
            </table>
          </section>

          <section className="p-3 flex gap-5">
            <section className="grow">
              <table>
                <tbody className="text-sm">
                  <tr>
                    <td className="text-right">Item Count:</td>
                    <td>{convertNumber(sum.qty).intoNormalAmount}</td>
                  </tr>
                  <tr>
                    <td className="text-right">Cash:</td>
                    <td></td>
                  </tr>
                  <tr>
                    <td className="text-right">Card:</td>
                    <td></td>
                  </tr>
                  <tr>
                    <td className="text-right">Check:</td>
                    <td></td>
                  </tr>
                  <tr>
                    <td className="text-right">Custom:</td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </section>

            <section className="flex flex-col justify-center text-center">
              <div className="text-xl">Total Amount</div>
              <div className="text-xl font-bold text-error">{convertNumber(sum.price).intoCurrency}</div>
            </section>

            <section className="flex flex-col justify-center text-center">
              <div className="text-xl">Disc Amount</div>
              <div className="text-xl font-bold text-error">0</div>
            </section>

            <section className="flex flex-col justify-center text-center">
              <div className="text-xl">Payment</div>
              <div className="text-xl font-bold text-error">0</div>
            </section>

            <section className="flex flex-col justify-center text-center">
              <div className="text-xl">Balance</div>
              <div className="text-xl font-bold">0</div>
            </section>
          </section>
        </div>

        <div className="drawer-side !h-full">
          <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>

          <RightLayout>
            <section className="grid grid-cols-2 gap-2">
              <ButtonSection
                icon={TbEdit}
                label="New Document"
                onClick={() => {
                  resetAlert().then(() => {
                    setCustomer(null)
                    reset()
                  })
                }}
              />

              <Payment price={sum.price} />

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
      </div>
    </section>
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
  const defaultValues: FormType = {
    handphone: ""
  }
  const { control, formState, handleSubmit, reset } = useForm<FormType>({
    defaultValues,
    resolver: yupResolver(validationSchema)
  })
  const onSubmit = (value: FormType): Promise<void> => {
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