// React
import { Fragment } from "react"

// Components
import { Button, Input, Label, Modal, RightLayout, RowList, Select } from "@/components"

// Icons
import { FaBarcode } from "react-icons/fa"
import { TbBook2, TbCalendarMonth, TbEdit, TbInfoCircle, TbLogout, TbMail, TbPrinter, TbSearch, TbSettings, TbTrash, TbWallet } from "react-icons/tb"

// Types
import type { IconType } from "react-icons"
import { Link } from "react-router-dom"
import { useToggle } from "@/utils"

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

  return (
    <section className="min-h-svh flex flex-col">
      <div className="grow drawer drawer-end lg:drawer-open h-full divide-x">
        <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

        <div className="drawer-content overflow-auto flex flex-col">
          <div className="bg-[#4d4d4d] p-3 flex justify-between items-center">
            <FindCustomer />
            <NewCustomer />
          </div>

          <div className="bg-[#4d4d4d] p-3 flex gap-3">
            <section className="grow flex flex-col gap-2">
              <section className="text-white flex gap-5">
                <section className="text-xl">
                  <div>INVOICE ID#</div>
                  <div>125-125463</div>
                </section>

                <section className="text-xl">
                  <div>SALES PERSON</div>
                  <div>Made Suteja</div>
                </section>

                <section className="text-xl">
                  <div>CUSTOMER</div>
                  <div>-</div>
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

function FindCustomer(): JSX.Element {
  // Hooks
  const { isActive, toggle } = useToggle(false)

  return (
    <Fragment>
      <section className="join">
        <input
          className="input join-item"
          placeholder="Mobile Number"
        />

        <button
          className="btn btn-primary join-item"
          onClick={toggle}
        >
          FIND
        </button>
      </section>

      {isActive && (
        <Modal
          isOpen
          title="CUSTOMER"
          closeModal={toggle}
        >
          <table className="table border-none">
            <tbody>
              <RowList
                label="NAME"
                value="-"
              />

              <RowList
                label="MOBILE"
                value="-"
              />

              <RowList
                label="COUNTRY"
                value="-"
              />

              <RowList
                label="ADDRESS"
                value="-"
              />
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