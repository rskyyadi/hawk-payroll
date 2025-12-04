/* eslint-disable react-hooks/exhaustive-deps */
// React
import { Fragment, useEffect, useState } from "react"

// Components
import {
  Button,
  DateInput,
  ErrorText,
  Loading,
  Modal,
  RowList
} from "@/components"

// Form
import { ErrorMessage } from "@hookform/error-message"
import { yupResolver } from "@hookform/resolvers/yup"
import { Controller, useForm } from "react-hook-form"

// Third-Party Libraries
import toast from "react-hot-toast"

// Types
import type { SuccessFetch } from "@/types"
import type { CustomerType } from "../../types"

// Utils
import { convertNumber, thisYear, useApi } from "@/utils"
import moment from "moment"
import { type FormType, getAddress, validationSchema } from "../../utils"
import { summaryTransactionPeriodic, useTransactionHistory } from "./utils"

export function FindCustomer(params: {
  onSuccess: (customer: CustomerType) => void
  isFindByListCustomer?: boolean
  handphone?: string
}): JSX.Element {
  // Types
  interface DataType {
    address: string
    country_name: string
    customer_id: number
    customer_name: string
    handphone: string
    price_level_name: string
  }

  // Hooks
  const api = useApi()
  const [data, setData] = useState<DataType | null>(null)

  // Functions
  const toggle = (): void => {
    setData(null)
  }

  // Form
  const defaultValues: FormType = {
    handphone: params.handphone || ""
  }
  const { control, formState, handleSubmit, reset } = useForm<FormType>({
    defaultValues,
    resolver: yupResolver(validationSchema)
  })
  const onSubmit = (value: FormType): Promise<void> => {
    return new Promise<void>((resolve) => {
      toast
        .promise(api.post(`/customer?handphone=${value.handphone}`), {
          loading: "Loading...",
          success: (res) => res.data.message,
          error: (err) => err.response.data.message ?? err.response.message
        })
        .then(
          (
            res: SuccessFetch<{
              payload: {
                address: string
                country_name: string
                customer_id: number
                customer_name: string
                handphone: string
                price_level_name: string
                province_name: string
                regency_name: string
                subdistrict_name: string
                village_name: string
              }
            }>
          ) => {
            // Vars
            const item = res.data.payload

            reset()
            setData({
              country_name: item.country_name,
              customer_id: item.customer_id,
              customer_name: item.customer_name,
              handphone: item.handphone,
              price_level_name: item.price_level_name,
              address: getAddress({
                address: item.address,
                province_name: item.province_name,
                regency_name: item.regency_name,
                subdistrict_name: item.subdistrict_name,
                village_name: item.village_name
              })
            })
          }
        )
        .catch(() => { })
        .finally(() => {
          resolve()
        })
    })
  }

  return (
    <Fragment>
      <form onSubmit={handleSubmit(onSubmit)}>
        {params.isFindByListCustomer ? (
          <Button
            type="submit"
            color="primary"
            size="sm"
            className="btn-sm join-item"
          >
            Submit
          </Button>
        ) : (
          <section className="join">
            <Controller
              name="handphone"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  className="input join-item"
                  placeholder="Mobile Number"
                />
              )}
            />
            <button type="submit" className="btn btn-primary join-item">
              FIND
            </button>
          </section>
        )}


        <ErrorMessage
          name="handphone"
          errors={formState.errors}
          render={({ message }) => <ErrorText text={message} />}
        />
      </form>

      {data && (
        <Modal isOpen title="CUSTOMER" closeModal={toggle}>
          <Modal.Body className="flex flex-col gap-3">
            <table className="table border-none">
              <tbody>
                <RowList label="NAME" value={data.customer_name} />

                <RowList label="MOBILE" value={data.handphone} />

                <RowList label="COUNTRY" value={data.country_name} />

                <RowList label="ADDRESS" value={data.address} />
              </tbody>
            </table>

            <TransactionHistory customer_id={data.customer_id} />
          </Modal.Body>

          <Modal.Footer>
            <Button
              color="primary"
              loading={formState.isSubmitting ? "true" : undefined}
              onClick={() => {
                toggle()

                params.onSuccess({
                  address: data.address,
                  customer_id: data.customer_id,
                  customer_name: data.customer_name,
                  price_level_name: data.price_level_name
                })
              }}>
              SUBMIT
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </Fragment>
  )
}


function TransactionHistory(params: { customer_id: number }): JSX.Element {
  // Hooks
  const { data, filter, isLoading, pagination, setDateFilter } =
    useTransactionHistory(params.customer_id)

  const transactionHistory = useTransactionHistory(params.customer_id)

  const summaryPeriodic = summaryTransactionPeriodic({
    data: transactionHistory?.data ?? []
  })

  useEffect(() => {
    if (params.customer_id) {
      setTimeout(() => {
        transactionHistory.setDateFilter("start_date", thisYear().fromDate)
        transactionHistory.setDateFilter("end_date", thisYear().toDate)
      }, 800)
    }
  }, [params?.customer_id])

  return (
    <section className="flex flex-col gap-1">
      <section className="flex flex-wrap gap-3">
        <DateInput
          label="DATE START"
          selected={moment(filter.start_date).toDate()}
          onChange={(res: Date | null) =>
            setDateFilter("start_date", moment(res).format("YYYY-MM-DD"))
          }
        />

        <DateInput
          label="DATE END"
          selected={moment(filter.end_date).toDate()}
          onChange={(res: Date | null) =>
            setDateFilter("end_date", moment(res).format("YYYY-MM-DD"))
          }
        />
      </section>

      <table className="table">
        <thead>
          <tr>
            <th>NO</th>
            <th>TRANSACTION DATE</th>
            <th>POS ID</th>
            <th>LOCATION</th>
            <th>SALES PERSON</th>
            <th>SUBTOTAL</th>
          </tr>
        </thead>

        <tbody>
          {isLoading || !data.length ? (
            <tr>
              <td colSpan={6}>
                <Loading errorText="No data available" loading={isLoading} />
              </td>
            </tr>
          ) : (
            data.map((item, key) => (
              <tr key={key}>
                <td>{pagination.page * pagination.total + (key + 1)}</td>
                <td>{moment(item.transaction_date).format("DD/MM/YYYY")}</td>
                <td>{item.trx_code}</td>
                <td>{item.location.location_name}</td>
                <td>{item.sales_person?.employee_name}</td>
                <td className="text-right">
                  {convertNumber(item.subtotal).intoCurrency}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <label className="label">
        <span className="label-text font-bold">Total Transaction</span>
      </label>

      <table className="table border-none">
        <tbody>
          <RowList
            className="border-none"
            label="This Day"
            value={convertNumber(summaryPeriodic.thisDay).intoCurrency}
          />

          <RowList
            className="border-none"
            label="This Month"
            value={convertNumber(summaryPeriodic.thisMonth).intoCurrency}
          />

          <RowList
            className="border-none"
            label="This Quarter"
            value={convertNumber(summaryPeriodic.thisQuarter).intoCurrency}
          />

          <RowList
            className="border-none"
            label="This Year"
            value={convertNumber(summaryPeriodic.thisYear).intoCurrency}
          />

          <RowList
            className="border-none"
            label="Totally All Time"
            value={convertNumber(summaryPeriodic.totallyAllTime).intoCurrency}
          />
        </tbody>
      </table>
    </section>
  )
}
