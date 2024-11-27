import { BaseTable, Loading, TableNumber } from "@/components";
import { convertNumber } from "@/utils";
import { useList } from "../utils";
import { Update } from "./Update";
import { ModalContext } from "@/pages/RecordSale/contexts";

type TableType = {
    dataList: ReturnType<typeof useList>
    isLoading: boolean
}

export function TableList({ dataList, isLoading }: TableType) {
    return (
        <div>
            <div className="overflow-x-auto">
                <BaseTable >
                    <thead>
                        <tr>
                            <th>NO</th>
                            <th>ID VENDOR</th>
                            <th>VENDOR</th>
                            <th>CATEGORY</th>
                            <th>HANDPHONE</th>
                            <th>EMAIL</th>
                            <th>COUNTRY</th>
                            <th>PROVINCE</th>
                            <th>REGENCY</th>
                            <th>ADDRESS</th>
                            <th>INVOICE AT  LOCATION</th>
                            <th>TOTAL INVOICE</th>
                            <th>ACTION</th>
                        </tr>
                    </thead>
                    <tbody>
                        <ModalContext.Provider value={{ refetch: dataList.refetch }}>
                            {isLoading || dataList?.data.length === 0 ? (
                                <tr>
                                    <td colSpan={12} className="text-center">
                                        <Loading loading={isLoading} errorText={isLoading ? "" : "No data available"} />
                                    </td>
                                </tr>
                            ) : dataList?.data?.map((item, key) => (
                                <tr>
                                    <td>
                                        {TableNumber({
                                            index: key,
                                            dataLength: dataList.paging?.size ?? 5,
                                            pageCurrent: dataList.paging?.page ?? 1,
                                            limit: dataList.paging?.size ?? 1,
                                            totalData: dataList.paging?.total ?? 0
                                        })}
                                    </td>
                                    <td>{item.vendor_code}</td>
                                    <td>{item.vendor_name}</td>
                                    <td>{item.vendor_category_name}</td>
                                    <td>{item.handphone}</td>
                                    <td>{item.email}</td>
                                    <td>{item.country_name}</td>
                                    <td>{item.province_name}</td>
                                    <td>{item.regency_name}</td>
                                    <td>{item.address}</td>
                                    <td>{item.invoice_in_location}</td>
                                    <td>{item.invoice_total ? convertNumber(item.invoice_total).intoCurrency : 0}</td>
                                    <td>
                                        <div className="flex justify-center">
                                            <Update vendorId={item.vendor_id}/>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </ModalContext.Provider>
                    </tbody>
                </BaseTable>
            </div>
        </div>
    )
}