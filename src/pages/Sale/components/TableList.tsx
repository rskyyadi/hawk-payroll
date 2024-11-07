import { ActionButton, BaseTable, Loading, TableNumber } from "@/components";
import { ListType } from "../types";
import { IoSendSharp } from "react-icons/io5";
import { convertNumber } from "@/utils";
import { DataTypePagination } from "@/types";

export function TableList({
    dataList,
    isLoading,
    asModal,
}: {
    dataList: DataTypePagination<ListType>
    isLoading: boolean,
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
                        {isLoading || dataList?.payload.length === 0 ? (
                            <tr>
                                <td colSpan={asModal ? 11 : 12} className="text-center">
                                    <Loading loading={isLoading} errorText={isLoading ? "" : "No data available"} />
                                </td>
                            </tr>
                        ) : dataList.payload.map((item, key) => (
                            <tr>
                                <td>
                                    {TableNumber({
                                        index: key,
                                        dataLength: dataList.pagination_data?.size ?? 5,
                                        pageCurrent: dataList.pagination_data?.page ?? 1,
                                        limit: dataList.pagination_data?.size ?? 1,
                                        totalData: dataList.pagination_data?.total ?? 0
                                    })}
                                </td>
                                {!asModal && <td ><IoSendSharp /></td>}
                                <td>{item.trx_code}</td>
                                <td>{item.transaction_date}</td>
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
                                            <ActionButton.Update />
                                            <ActionButton.Delete />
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