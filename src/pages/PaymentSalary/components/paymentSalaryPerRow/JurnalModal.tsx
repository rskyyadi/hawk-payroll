import { CommandButton, JournalTable, Modal } from "@/components"
import { convertNumber, useCoacheque, useToggle } from "@/utils"
import { useFormContext, useWatch } from "react-hook-form"
import { PaymentSalaryFormType } from "../../schemas/paymentSalarySchema"
import moment from "moment"

export function JurnalModal() {
    // Hooks
    const { isActive, toggle } = useToggle(false)

    // form
    const { control } = useFormContext<PaymentSalaryFormType>()
    const details = useWatch({ control, name: "details" })
    const transaction_date = useWatch({ control, name: "transaction_date" })
    const trx_code = useWatch({ control, name: "trx_code" })
    const coaPayrolId = useWatch({ control, name: "coa_payroll_id" })

    const totalDebet = details?.filter(item => item.payroll_type === "1").reduce((sum, item) => sum + Number(item.amount_component), 0) ?? 0
    const totalKredit = details?.filter(item => item.payroll_type === "2").reduce((sum, item) => sum + Number(item.amount_component), 0) ?? 0
    const payrollCredit = totalDebet - totalKredit

    // hooks
    const { data: dataCoacheque } = useCoacheque()
    const coacheque = dataCoacheque?.find(item => item.value === coaPayrolId)?.label


    return (
        <>
            <CommandButton actiontype="journal" onClick={toggle} />

            {isActive && (
                <Modal isOpen title="JOURNAL" closeModal={toggle} size="full">
                    <Modal.Body>
                        <div className="p-4">
                            <JournalTable>
                                <JournalTable.Content>
                                    <thead className="!bg-black !text-white text-center">
                                        <tr>
                                            <th className="whitespace-nowrap">DATE</th>
                                            <th>IDM</th>
                                            <th>ACCOUNT</th>
                                            <th>DEBET</th>
                                            <th>CREDIT</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {details?.map((item, index) => {
                                            return (
                                                <tr key={index}>
                                                    <td >{moment(transaction_date).format("DD-MM-YYYY")}</td>
                                                    <td>{trx_code}</td>
                                                    <td>{`${item.coa_code} - ${item.coa_name}`}</td>
                                                    <td className="text-right">{item.payroll_type === "1" ? convertNumber(Number(item.amount_component)).intoCurrency : ""}</td>
                                                    <td className="text-right">{item.payroll_type === "2" ? convertNumber(Number(item.amount_component)).intoCurrency : ""}</td>
                                                </tr>
                                            )
                                        })}

                                        {coacheque && (
                                            <tr>
                                                <td>{moment(transaction_date).format("DD-MM-YYYY")}</td>
                                                <td>{trx_code}</td>
                                                <td>{coacheque}</td>
                                                <td className="text-right">-</td>
                                                <td className="text-right">
                                                    {convertNumber(Number(payrollCredit)).intoCurrency}
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </JournalTable.Content>

                                <JournalTable.Amount>
                                    <tfoot>
                                        <tr className="text-xl font-bold">
                                            <th className="text-right">TOTAL</th>
                                            <th className="text-right">
                                                {convertNumber(totalDebet).intoCurrency}
                                            </th>
                                            <th className="text-right">
                                                {convertNumber(totalKredit + payrollCredit).intoCurrency}
                                            </th>
                                        </tr>
                                    </tfoot>
                                </JournalTable.Amount>
                            </JournalTable>
                        </div>
                    </Modal.Body>
                </Modal>
            )}
        </>
    )
}