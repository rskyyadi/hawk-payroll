// React
import { Fragment, useState } from "react"

// Components
import { Button, ErrorText, Input, Label, Modal, RightLayout, RowList, Select } from "@/components"

// Icons
import { FaBarcode } from "react-icons/fa"
import { TbBook2, TbCalendarMonth, TbEdit, TbInfoCircle, TbLogout, TbMail, TbPrinter, TbSearch, TbSettings, TbTrash, TbWallet } from "react-icons/tb"

// Types
import type { IconType } from "react-icons"
import { Link } from "react-router-dom"
import { useApi, useHandleAuth, useToggle } from "@/utils"
import { FormType, getAddress, useCodeInvoice, validationSchema } from "./utils"
import { Controller, useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { ErrorMessage } from "@hookform/error-message"
import { SuccessFetch } from "@/types"
import toast from "react-hot-toast"

// Types
interface ListType {
  icon: IconType
  label: string
}

export default function RecordSale(): JSX.Element {
  // Vars
  const menuList: ListType[] = [
    {
      icon: TbEdit,
      label: "New Document"
    },
    {
      icon: TbWallet,
      label: "Payment"
    },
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
  const [customer, setCustomer] = useState<null | string>(null)
  const { userTokenData } = useHandleAuth();
  const userToken = userTokenData()
  const { code } = useCodeInvoice()

  return (
    <section className="min-h-svh flex flex-col">
      <div className="grow drawer drawer-end lg:drawer-open h-full divide-x">
        <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

        <div className="drawer-content overflow-auto flex flex-col">
          <div className="bg-[#4d4d4d] p-3 flex justify-between items-center">
            <FindCustomer onSuccess={setCustomer} />
            <NewCustomer />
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
                  <div>{customer ?? "-"}</div>
                </section>
              </section>

              <section className="join gap-1">
                <button className="btn btn-sm join-item">
                  <FaBarcode size={24} />
                </button>

                <input
                  placeholder="Item Code"
                  className="input input-sm join-item"
                />

                <input
                  placeholder="Description"
                  className="input input-sm join-item"
                />

                <input
                  placeholder="Qty"
                  className="input input-sm join-item"
                />
              </section>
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
            </table>
          </section>

          <section className="p-3 flex gap-5">
            <section className="grow">
              <table>
                <tbody className="text-sm">
                  <tr>
                    <td className="text-right">Item Count:</td>
                    <td>120</td>
                  </tr>
                  <tr>
                    <td className="text-right">Cash:</td>
                    <td>750,000</td>
                  </tr>
                  <tr>
                    <td className="text-right">Card:</td>
                    <td>630,000</td>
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
              <div className="text-xl font-bold text-error">100,000,000</div>
            </section>

            <section className="flex flex-col justify-center text-center">
              <div className="text-xl">Disc Amount</div>
              <div className="text-xl font-bold text-error">100,000,000</div>
            </section>

            <section className="flex flex-col justify-center text-center">
              <div className="text-xl">Payment</div>
              <div className="text-xl font-bold text-error">100,000,000</div>
            </section>

            <section className="flex flex-col justify-center text-center">
              <div className="text-xl">Balance</div>
              <div className="text-xl font-bold">100,000,000</div>
            </section>
          </section>
        </div>

        <div className="drawer-side !h-full">
          <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>

          <RightLayout>
            <section className="grid grid-cols-2 gap-2">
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

function ButtonSection(params: ListType): JSX.Element {
  // Vars
  const Icon = params.icon

  return (
    <div
      className="bg-white p-3 flex flex-col items-center"
    >
      <Icon size={44} />
      <div className="text-center text-xs">{params.label}</div>
    </div>
  )
}

function FindCustomer(params: { onSuccess: (customer_name: string) => void }): JSX.Element {
  // Types
  interface DataType {
    address: string
    country_name: string
    customer_name: string
    handphone: string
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
          customer_name: string
          handphone: string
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
          customer_name: item.customer_name,
          handphone: item.handphone,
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

          <Modal.Footer>
            <Button
              color="primary"
              loading={formState.isSubmitting ? "true" : undefined}
              onClick={() => {
                params.onSuccess(data.customer_name)
                toggle()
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

function NewCustomer() {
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
        <Modal
          isOpen
          title="CUSTOMER"
          closeModal={toggle}
        >
          <table className="table border-none">
            <tbody>
              <tr>
                <td>
                  <Label text="NAME" />
                </td>

                <td>
                  <Input />
                </td>
              </tr>

              <tr>
                <td>
                  <Label text="MOBLE" />
                </td>

                <td>
                  <Input />
                </td>
              </tr>

              <tr>
                <td>
                  <Label text="COUNTRY" />
                </td>

                <td>
                  <Select />
                </td>
              </tr>

              <tr>
                <td>
                  <Label text="ADDRESS" />
                </td>

                <td>
                  <Input />
                </td>
              </tr>
            </tbody>
          </table>

          <Modal.Footer>
            <Button
              color="primary"
              onClick={toggle}
            >
              SUBMIT
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </Fragment>
  )
  
}