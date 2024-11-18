import { BaseTable, Loading, TableNumber } from "@/components";
import { useList } from "../utils";
import { convertNumber } from "@/utils";
import { Update } from "./Update";
import { ModalContext } from "@/pages/RecordSale/contexts";

export function TableList({
  dataList,
}: {
  dataList: ReturnType<typeof useList>
}) {
  return (
    <div>
      <div className="overflow-x-auto">
        <BaseTable >
          <thead>
            <tr>
              <th>NO</th>
              <th>ID CUSTOMER</th>
              <th>CUSTOMER</th>
              <th>HANDPHONE</th>
              <th>EMAIL</th>
              <th>COUNTRY</th>
              <th>PROVINCE</th>
              <th>REGENCY</th>
              <th>ADDRESS</th>
              <th className="whitespace-pre-line">INVOICE AT LOCATION</th>
              <th className="whitespace-pre-line">TOTAL INVOICE </th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            <ModalContext.Provider value={{ refetch: dataList.refetch }}>
            {dataList?.isLoading || dataList?.data.length === 0 ? (
              <tr>
                <td colSpan={12} className="text-center">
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
                <td >{item.customer_code}</td>
                <td>{item.customer_name}</td>
                <td>{item.handphone}</td>
                <td>{item.email}</td>
                <td>{item.country_name}</td>
                <td>{item.province_name}</td>
                <td>{item.regency_name}</td>
                <td>{item.address}</td>
                <td className="text-right">{item.invoice_in_location ? convertNumber(item.invoice_in_location).intoCurrency : 0}</td>
                <td className="text-right">{item.invoice_total ? convertNumber(item.invoice_total).intoCurrency : 0}</td>
                <td>
                  <section className="flex justify-center">
                    <Update customerId={item.customer_id}/>
                  </section>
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
