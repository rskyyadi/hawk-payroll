import { BaseTable, Loading, TableNumber } from "@/components";
import { ListType } from "../types";
import { convertNumber } from "@/utils";
import { DataTypePagination } from "@/types";
import { ReactBarcode } from "react-jsbarcode";
import { PicturesSection } from "@/pages/RecordTask/components";
import { TableHeaderSort } from "./TableHeaderSort";
import { useState } from "react";
import { FilterTask } from "./FilterTask";

type TableType = {
    dataList: DataTypePagination<ListType>
    isLoading: boolean,
    asModal?: boolean,
}
type headerState = { title: string, sort: boolean, align?: 'left' | 'right' }

export function TableList({ dataList, isLoading }: TableType) {
    const [pagination, setPagination] = useState<FilterTask>({
        page: 1,
        limit: 10,
        total: 0,
        pages: 1,
        size: 0,
        keyword: "",
        sort: "",
      })
    const dummyPicture = [
        {
          name: "Nusantara",
          url: "https://api-dev.erp.hawknusantara.com/api/getimage/?imgpath=assets%2F991CJKVH1X%2FPRODUCT_PICTURE%2FPIC0000001.jpg"
        }
    ]
    const header: headerState[] = [
        { title: "SELLING PRICE", sort: true },
        { title: "PICTURE", sort: false },
        { title: "STOCK IN", sort: false },
        { title: "STOCK OUT", sort: false },
        { title: "SOH", sort: true }
      ]
    
      const sortMapping: Record<string, string> = {
        'SELLING PRICE': 'bank_code',
        'PICTURE': 'bank_name',
        'STOCK IN': 'description',
        'STOCK OUT': 'description',
        'SOH': 'description'
      }
      const handleSort = (item: string, sortType: string) => {
        const sortParam = sortMapping[item] ? `${sortMapping[item]}:${sortType}` : '';
        setPagination({ ...pagination, sort: sortParam, page: 1 })
      }

    return (
        <div>
            <div className="overflow-x-auto">
                <BaseTable >
                    <thead>
                        <tr>
                            <th>NO</th>
                            <th>BARCODE</th>
                            <th>DESCRIPTION</th>
                            <th>UNIT SELLING</th>
                            <TableHeaderSort
                                title={header}
                                onSort={(item, sortType) => handleSort(item, sortType)}
                            />
                            <th>STOCK IN</th>
                            <th>STOCK OUT</th>
                            <th>SOH</th> {/* <WITH FILTER */}
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading || dataList?.payload.length === 0 ? (
                            <tr>
                                <td colSpan={12} className="text-center">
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
                                <td><ReactBarcode options={{ width: 0.5, fontSize: 11, height: 23 }} value={`${item.trx_code}`} /></td>
                                <td>{item.trx_code}</td>
                                <td>{item.transaction_date}</td>
                                <td>{item.total_sales}</td>
                                <td>
                                  {dummyPicture && (
                                    <div className="w-[400px] lg:w-[200px]">
                                      <PicturesSection dataPicture={dummyPicture} items={1} width="100%" height="100px" />
                                    </div>
                                  )}
                                </td>
                                <td>{item.customer.customer_name}</td>
                                <td className="text-center">{item.qty_order ? convertNumber(item.qty_order).intoNormalAmount : 0}</td>
                                <td className="text-right">{item.total_sales ? convertNumber(item.total_sales).intoCurrency : 0}</td>
                                <td className="text-right">{item.paid ? convertNumber(item.paid).intoCurrency : 0}</td>
                                <td className="text-right">{item.exchange ? convertNumber(item.exchange).intoCurrency : 0}</td>
                            </tr>
                        ))}
                    </tbody>
                </BaseTable>
            </div>
        </div>
    )
}