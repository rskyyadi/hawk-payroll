import { ActionButton, BaseTable } from "@/components";
import { ListType } from "../types";
import { IoSendSharp } from "react-icons/io5";
import { convertNumber } from "@/utils";

export function TableList() {

    const data: ListType[] = [
        {
            trx_code: "IV00120241100001",
            transaction_date: "16/05/2024",
            Employee_name: "BUDI ",
            location_name: "MAIN WAREHOUSE",
            customer_name: "PT MAJU JAYA",
            quantity_invoice: 100,
            total_sales: 900000,
            paid: 1000000,
            exchange: 100000
        }
    ]

    return (
            <div className="overflow-x-auto">
                <BaseTable >
                <thead>
                    <tr>
                        <th>NO</th>
                        <th colSpan={2}>INVOICE ID#</th>
                        <th>DATE</th>
                        <th>EMPLOYEE</th>
                        <th>LOCATION</th>
                        <th>CUSTOMER</th>
                        <th className="whitespace-pre-line">QTY ORDER</th>
                        <th className="whitespace-pre-line">TOTAL SALES</th>
                        <th className="whitespace-pre-line">TOTAL PAID</th>
                        <th className="whitespace-pre-line">TOTAL EXCHANGE</th>
                        <th>ACTION</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item, key) => (
                        <tr>
                            <td>{key + 1}</td>
                            <td ><IoSendSharp /></td>
                            <td>{item.trx_code}</td>
                            <td>{item.transaction_date}</td>
                            <td>{item.Employee_name}</td>
                            <td>{item.location_name}</td>
                            <td>{item.customer_name}</td>
                            <td>{convertNumber(item.quantity_invoice).intoNormalAmount}</td>
                            <td>{convertNumber(item.total_sales).intoCurrency}</td>
                            <td>{convertNumber(item.paid).intoCurrency}</td>
                            <td>{convertNumber(item.exchange).intoCurrency}</td>
                            <td>
                                <section className="flex justify-center">
                                    <ActionButton.Update />
                                    <ActionButton.Delete />
                                </section>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </BaseTable>
            </div>
    )
}