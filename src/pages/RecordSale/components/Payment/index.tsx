// React
import { Fragment } from "react"

// Components
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react"
import { Button } from "@/components"
import { ButtonSection } from ".."
import { Cash, EditButton } from "./components"

// Icons
import { TbWallet } from "react-icons/tb"

// Utils
import { useToggle } from "@/utils"

export function Payment(): JSX.Element {
  // Vars
  const paymentMethods: string[] = ["Cash", "Credit Card", "Debit Card", "Qris", "E-Money", "Voucher"]

  // Hooks
  const { isActive, toggle } = useToggle(false)

  return (
    <Fragment>
      <button
        type="button"
        onClick={toggle}
      >
        <ButtonSection
          icon={TbWallet}
          label="Payment"
        />
      </button>

      {isActive && (
        <Dialog
          open
          as="div"
          className="relative z-10 focus:outline-none"
          onClose={toggle}
        >
          <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
            <div className="flex min-h-full items-center justify-center">
              <DialogPanel
                transition
                className="w-full max-w-[80dvw] h-[75dvh] bg-[#4d4d4d] opacity-95 p-6 backdrop-blur-2xl duration-300 ease-out data-[closed]:transform-[scale(95%)] data-[closed]:opacity-0"
              >
                <DialogTitle as="h3" className="text-base/7 font-bold text-white text-4xl flex items-end gap-3">
                  <TbWallet /> PAYMENT
                </DialogTitle>

                <section className="h-max grid grid-cols-7 divide-x text-white">
                  <div className="p-3 col-span-4">
                    <table className="table">
                      <tbody>
                        <tr className="text-3xl font-bold border-0">
                          <td>TOTAL</td>
                          <td className="h-[1px]">:</td>
                          <td className="text-right">2,130,000</td>
                        </tr>

                        {paymentMethods.map((item, key) => (
                          <tr key={key}>
                            <td>{item}</td>
                            <td className="h-[1px]">:</td>

                            <td className="text-right">
                              <div className="join w-fit">
                                <input className="input input-sm text-black join-item" />
                                {key === 0 ? (
                                  <Cash />
                                ) : (
                                  <EditButton />
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}

                        <tr className="text-3xl font-bold border-0">
                          <td>PAID</td>
                          <td className="h-[1px]">:</td>
                          <td className="text-right">2,130,000</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="p-3 col-span-3 flex flex-col gap-5">
                    <div className="text-primary text-5xl font-bold">BALANCE</div>
                    <div className="text-white text-5xl font-bold">0</div>
                    <div className="text-primary text-5xl font-bold">EXCHANGE</div>
                    <div className="text-white text-5xl font-bold">20,000</div>

                    <section className="flex justify-end gap-3">
                      <Button
                        className="bg-white"
                        onClick={toggle}
                      >
                        Cancel
                      </Button>

                      <Button
                        color="primary"
                        onClick={toggle}
                      >
                        Save
                      </Button>
                    </section>
                  </div>
                </section>
              </DialogPanel>
            </div>
          </div>
        </Dialog>
      )}
    </Fragment>
  )
}