// React
import { Fragment } from "react"

// Components
import { Input, Label, Modal } from "@/components"
import { EditButton } from "."

// Utils
import { useToggle } from "@/utils"

export function Cash(): JSX.Element {
  // Vars
  const inputLabelList: string[] = ["Card Name", "Name on Card", "Acc / Card Number", "Authorization Code", "Note"]

  // Hooks
  const { isActive, toggle } = useToggle(false)

  return (
    <Fragment>
      <EditButton onClick={toggle} />

      {isActive && (
        <Modal
          isOpen
          title=""
          closeModal={toggle}
        >
          <Modal.Body>
            <table className="table border-none">
              <tbody>
                {inputLabelList.map((item, key) => (
                  <tr key={key}>
                    <td>
                      <Label text={item} />
                    </td>

                    <td>
                      <Input />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Modal.Body>
        </Modal>
      )}
    </Fragment>
  )
}