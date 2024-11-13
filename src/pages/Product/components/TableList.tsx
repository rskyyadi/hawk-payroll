import { BaseTable, Loading, TableNumber } from "@/components";
import { convertNumber } from "@/utils";
import { ReactBarcode } from "react-jsbarcode";
import { TableHeaderSort } from "./TableHeaderSort";
import { PicturesSection } from "./PictureSection";
import { useList } from "../utils";

type headerState = { title: string, sort: boolean, align?: 'left' | 'right' }
type TableType = {
    dataList: ReturnType<typeof useList>
    isLoading: boolean,
    header: headerState[],
    handleSort: (item: string, sortType: string) => void
}

export function TableList({ dataList, isLoading, header, handleSort }: TableType) {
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
                        </tr>
                    </thead>
                    <tbody>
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
                                <td><ReactBarcode options={{ width: 0.5, fontSize: 11, height: 23 }} value={`${item.product_barcode}`} /></td>
                                <td>{item.product_name}</td>
                                <td>{item.mr_unit_name}</td>
                                <td className="text-center">{item.selling_price ? convertNumber(item.selling_price).intoCurrency : 0}</td>
                                <td>
                                  {item?.product_picture && (
                                    <div className="w-[400px] lg:w-[200px]">
                                      <PicturesSection dataPicture={item?.product_picture} items={1} width="100%" height="100px" />
                                    </div>
                                  )}
                                </td>
                                <td className="text-center">{item.stokin ? convertNumber(item.stokin).intoCurrency : 0}</td>
                                <td className="text-center">{item.stokout ? convertNumber(item.stokout).intoCurrency : 0}</td>
                                <td className="text-right">{item.soh ? convertNumber(item.soh).intoCurrency : 0}</td>
                            </tr>
                        ))}
                    </tbody>
                </BaseTable>
            </div>
        </div>
    )
}