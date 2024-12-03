import moment from "moment"
import { DataType } from "../hooks"

type SummaryTransactionPeriodic = {
  data: DataType[]
}

type ReturnSummaryTransactionPeriodic = {
  thisDay: number
  thisMonth: number
  thisQuarter: number
  thisYear: number
  totallyAllTime: number
}

export const summaryTransactionPeriodic = ({
  data = []
}: SummaryTransactionPeriodic): ReturnSummaryTransactionPeriodic => {
  return data?.reduce(
    (acc, curr) => {
      if (moment(curr.transaction_date).isSame(moment(), "day")) {
        acc.thisDay += curr.subtotal
      }

      if (moment(curr.transaction_date).isSame(moment(), "month")) {
        acc.thisMonth += curr.subtotal
      }

      if (moment(curr.transaction_date).isSame(moment(), "quarter")) {
        acc.thisQuarter += curr.subtotal
      }

      if (moment(curr.transaction_date).isSame(moment(), "year")) {
        acc.thisYear += curr.subtotal
      }

      acc.totallyAllTime += curr.subtotal

      return acc
    },
    {
      thisDay: 0,
      thisMonth: 0,
      thisQuarter: 0,
      thisYear: 0,
      totallyAllTime: 0
    }
  )
}
