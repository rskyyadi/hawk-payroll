import {BaseTable, Loading, TableNumber } from "@/components";
import { convertNumber } from "@/utils";
import { Detail } from "./Detail";
import { useList } from "../utils";
import { Delete } from "./Delete";
import moment from "moment";


export function TableList({
    dataList,
    asModal,
}: {
    dataList: ReturnType<typeof useList>
    asModal?: boolean,
}) {
    return (
        <div>
            <div className="overflow-x-auto">
                <BaseTable >
                    <thead>
                        <tr>
                            <th>NO</th>
                            <th colSpan={asModal ? 1 : 2}>INVOICE ID#</th>
                            <th>DATE</th>
                            <th>EMPLOYEE</th>
                            <th>LOCATION</th>
                            <th>CUSTOMER</th>
                            <th className="whitespace-pre-line">QTY ORDER</th>
                            <th className="whitespace-pre-line">TOTAL SALES</th>
                            <th className="whitespace-pre-line">TOTAL PAID</th>
                            <th className="whitespace-pre-line">TOTAL EXCHANGE</th>
                            {!asModal && <th>ACTION</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {dataList?.isLoading || dataList?.data.length === 0 ? (
                            <tr>
                                <td colSpan={asModal ? 11 : 12} className="text-center">
                                    <Loading loading={dataList?.isLoading} errorText={dataList.isLoading ? "" : "No data available"} />
                                </td>
                            </tr>
                        ) : dataList.data.map((item, key) => (
                            <tr>
                                <td>
                                    {TableNumber({
                                        index: key,
                                        dataLength: dataList?.paging?.limit ?? 5,
                                        pageCurrent: dataList?.paging?.page ?? 1,
                                        limit: dataList?.paging?.size ?? 1,
                                        totalData: dataList?.paging?.total ?? 0
                                    })}
                                </td>
                                {!asModal && 
                                    <td>
                                        <Detail invoiceId= {item.invoice_id}/>
                                    </td>}
                                <td>{item.trx_code}</td>
                                <td>{moment(item.transaction_date).format("DD/MM/YYYY")}</td>
                                <td>{item.employee.employee_name}</td>
                                <td>{item.location.location_name}</td>
                                <td>{item.customer.customer_name}</td>
                                <td className="text-center">{item.qty_order ? convertNumber(item.qty_order).intoNormalAmount : 0}</td>
                                <td className="text-right">{item.total_sales ? convertNumber(item.total_sales).intoCurrency : 0}</td>
                                <td className="text-right">{item.paid ? convertNumber(item.paid).intoCurrency : 0}</td>
                                <td className="text-right">{item.exchange ? convertNumber(item.exchange).intoCurrency : 0}</td>
                                {!asModal && (
                                    <td>
                                        <section className="flex justify-center">
                                            {item.approval_status === 1 && <Delete data={item}/>}
                                        </section>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </BaseTable>
            </div>
        </div>
    )
}