import { convertNumber } from "@/utils"

export function Summary({
  sumDataSales,
  sumDataPaid,
  sumDataExchange
}: {
  sumDataSales: number
  sumDataPaid: number
  sumDataExchange: number
}) {
    return (
        <div>
            <div className="label-text font-bold flex justify-end text-right">
              <div>
                <div>SUMMARY TOTAL SALES</div>
                <div>SUMMARY TOTAL PAID</div>
                <div>SUMMARY TOTAL EXCHANGES</div>
              </div>
              <div className="mx-2">
                <div>:</div>
                <div>:</div>
                <div>:</div>
              </div>
              <div>
                <div>{sumDataSales ? convertNumber(sumDataSales).intoCurrency : 0}</div>
                <div>{sumDataPaid ? convertNumber(sumDataPaid).intoCurrency : 0}</div>
                <div>{sumDataExchange ? convertNumber(sumDataExchange).intoCurrency : 0}</div>
              </div>
            </div>
        </div>
    )
}