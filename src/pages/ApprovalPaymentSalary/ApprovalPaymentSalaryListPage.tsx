import { useEffect, useState } from "react";
import {
  BaseTable,
  Card,
  HeaderMenu,
  Select,
  TableFetching,
  Button,
  Checkbox,
  ModalApprovalConfirmation
} from "@/components";
import { useGetListApprovalPaymentSalary } from "./utils";
import { ApprovalPaymentSalaryParams } from "./types";
import { convertNumber, useCoreApi } from "@/utils";
import { useDropdownSalaryId } from "@/hooks";
import { APPROVAL_DROPDOWN_DATA, ApprovalEnum } from "@/enums";
import toast from "react-hot-toast";
import { useSelectedApprovalPaymentSalary } from "./hooks";
import moment from "moment";

type ModalType = { 
  type: "approved" | "rejected"
  show: boolean
}

export const ApprovalPaymentSalaryListPage = () => {
  const api = useCoreApi()
  const getDataSalaryId = useDropdownSalaryId()
  const maxSalaryId = getDataSalaryId?.data?.length ? Math.max(...getDataSalaryId.data.map(item => Number(item?.value))) : null;

  const [modalConfig, setModalConfig] = useState<ModalType>({ type: "approved", show: false })
  const [filterOutside, setFilterOutside] = useState<ApprovalPaymentSalaryParams>({
    payroll_payment_salary_id: undefined,
    approve_status: undefined
  })
  
  const getDataBaseSalary = useGetListApprovalPaymentSalary(filterOutside);
  const selectData = useSelectedApprovalPaymentSalary()
  const selectableRows = getDataBaseSalary?.data?.rows?.filter(val => val?.approve_status === ApprovalEnum.PENDING) ?? []
  const allChecked = selectableRows.length > 0 && selectableRows?.every(row => selectData?.selectedRows?.some(val => val?.payroll_payment_salary_id === row?.payroll_payment_salary_id))

  const incomeColumns = getDataBaseSalary?.data?.columns?.income ?? []
  const deductionColumns = getDataBaseSalary?.data?.columns?.deduction ?? []

  const onApprovePayment = (approve_status: ApprovalEnum) => {
    const payloadMapper = selectData?.selectedRows?.map(item => item.payroll_payment_salary_id)?.filter((id): id is number => typeof id === "number")

    return new Promise<void>((resolve) => {
      toast.promise(api.post(`/payroll-transaction-payment-salary/approve-salary-payment?approve_status=${approve_status}`, payloadMapper), {
        loading: "Loading...",
        success: (res) => res?.data?.message,
        error: (err) => err?.response?.data?.message
      })
      .then(() => {
        setModalConfig({ ...modalConfig, show: false })
        getDataBaseSalary.refetch()
      })
      .catch(() => getDataBaseSalary.refetch())
      .finally(resolve)
    })
  }

  const isEmpty = getDataBaseSalary?.loading || getDataBaseSalary?.data?.rows?.length === 0

  useEffect(() => {
    if (getDataBaseSalary.loading) selectData.clear()
    // eslint-disable-next-line
  }, [getDataBaseSalary.loading]);

  useEffect(() => {
    if (maxSalaryId && !filterOutside.payroll_payment_salary_id) {
      setFilterOutside((prev) => ({
        ...prev,
        payroll_payment_salary_id: maxSalaryId,
        approve_status: ApprovalEnum.PENDING
      }));
    }

    // eslint-disable-next-line
  }, [maxSalaryId]);

  return (
    <section className="px-5 pt-2 flex flex-col">
      <HeaderMenu title="TRANSACTION | APPROVAL PAYMENT SALARY "/>

      <Card>
        <Card.Body className="flex-row items-center gap-2 sticky top-[28px] z-[2] bg-white">
          <Select
            label="SALARY ID"
            placeholder="Select salary id"
            className="lg:w-[400px] md:w-full me-2"
            width={true}
            isLoading={getDataSalaryId?.loading}
            options={getDataSalaryId?.data}
            value={getDataSalaryId?.data?.find((item) => item.value === String(filterOutside?.payroll_payment_salary_id) )}
            onChange={(e) => setFilterOutside({ ...filterOutside, payroll_payment_salary_id: Number(e?.value) })}
          />
          <Select
            label="STATUS APPROVAL"
            placeholder="Select status approval"
            className="lg:w-[400px] md:w-full me-2"
            width={true}
            isLoading={getDataSalaryId?.loading}
            options={APPROVAL_DROPDOWN_DATA}
            value={APPROVAL_DROPDOWN_DATA?.find((item) => item.value === String(filterOutside?.approve_status) )}
            onChange={(e) => setFilterOutside({ ...filterOutside, approve_status: Number(e?.value) })}
          />
        </Card.Body>

        <Card.Body>
          <div className="overflow-x-auto">
            <BaseTable>
              <thead className="!bg-black !text-white text-center">
                <tr>
                  <th rowSpan={2} className="border border-white">NO</th>
                  <th rowSpan={2} className="border border-white">PAYMENT SALARY ID</th>
                  <th rowSpan={2} className="border border-white">DATE</th>
                  <th rowSpan={2} className="border border-white">CODE</th>
                  <th rowSpan={2} className="border border-white">EMPLOYEE</th>
                  <th rowSpan={2} className="border border-white">DIVISI</th>
                  <th rowSpan={2} className="border border-white">DEPARTEMEN</th>
                  <th rowSpan={2} className="border border-white">POSITION</th>
                  {incomeColumns.length > 0 && (<th colSpan={incomeColumns.length} className="border border-white">INCOME</th>)}
                  {deductionColumns.length > 0 && (<th colSpan={deductionColumns.length} className="border border-white">DEDUCTION</th>)}
                  <th rowSpan={2} className="border border-white">BALANCE</th>
                  <th rowSpan={2} className="border border-white">
                    <Checkbox 
                      checked={allChecked}
                      onChange={(e) => selectData.toggleAll(getDataBaseSalary?.data?.rows ?? [], e.target.checked)}
                    />
                  </th>
                  <th rowSpan={2} className="border border-white">ACTION</th>
                </tr>
                <tr>
                  {incomeColumns.map((col) => (<th key={`income-${col}`} className="border border-white">{col}</th>))}
                  {deductionColumns.map((col) => (<th key={`deduction-${col}`} className="border border-white">{col}</th>))}
                </tr>
              </thead>
              <tbody>
                {isEmpty ? <TableFetching colSpan={12} loading={getDataBaseSalary?.loading} /> : getDataBaseSalary?.data?.rows?.map((value, key) => {

                  return (
                    <tr>
                      <td className="text-center border border-black px-0">{key + 1}</td>
                      <td className="border border-black">{value?.trx_code ?? "-"}</td>
                      <td className="border border-black">{value?.transaction_date ? moment(value?.transaction_date).format("DD/MM/YYYY") : "-"}</td>
                      <td className="border border-black">{value?.employee_code ?? "-"}</td>
                      <td className="border border-black">{value?.employee_name ?? "-"}</td>
                      <td className="border border-black">{value?.department_name ?? "-"}</td>
                      <td className="border border-black">{value?.job_position_name ?? "-"}</td>
                      <td className="border border-black">{value?.payroll_period_name ?? "-"}</td>
                      {incomeColumns?.map((col) => (
                        <td key={`income-${key}-${col}`} className="text-right border border-black">
                          {value?.[col]?.amount !== undefined ? convertNumber(value?.[col]?.amount).intoCurrency : "-"}
                        </td>
                      ))}
                      {deductionColumns.map((col) => (
                        <td key={`deduction-${key}-${col}`} className="text-right border border-black">
                          {value?.[col]?.amount !== undefined ? convertNumber(value?.[col]?.amount).intoCurrency : "-"}
                        </td>
                      ))}
                      <td className="text-right border border-black">{value?.Total ? convertNumber(value?.Total).intoCurrency : "-"}</td>
                      <td className="text-center border border-black">
                        <Checkbox
                          disabled={Boolean(value?.approve_status !== ApprovalEnum.PENDING)}
                          value={Boolean(value?.approve_date) || selectData?.selectedRows?.some(val => val?.payroll_payment_salary_id === value?.payroll_payment_salary_id)}
                          onChange={(e) => selectData.toggleRow(value, e.target.checked)}
                        />
                      </td>
                      <td className="text-center border border-black">
                        <div className="flex justify-center items-center">
                          <Button 
                            color="error" 
                            onClick={() => {
                              setModalConfig({ type: "rejected", show: true })
                              selectData.toggleRow(value, true)
                            }} 
                            disabled={Boolean(value?.approve_status !== ApprovalEnum.PENDING)}
                          >
                            REJECT
                          </Button>
                          <Button 
                            color="primary" 
                            onClick={() => {
                              setModalConfig({ type: "approved", show: true })
                              selectData.toggleRow(value, true)
                            }}
                            disabled={Boolean(value?.approve_status !== ApprovalEnum.PENDING)}
                          >
                            APPROVE
                          </Button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </BaseTable>
          </div>

          {selectData?.selectedRows?.length > 0 && <div className="flex justify-end mt-5">
            <div className="flex gap-2">
              <Button className="bg-[#E6E6E6]" onClick={() => getDataBaseSalary.refetch()}>
                CANCLE
              </Button>
              <Button color="error" onClick={() => setModalConfig({ type: "rejected", show: true })}>
                REJECT
              </Button>
              <Button color="primary" onClick={() => setModalConfig({ type: "approved", show: true })}>
                APPROVE
              </Button>
            </div>
          </div>}
        </Card.Body>
      </Card>

      <ModalApprovalConfirmation
        type={modalConfig?.type}
        show={modalConfig.show} 
        onHide={() => setModalConfig({ ...modalConfig, show: false })}
        onButtonClick={() => onApprovePayment(modalConfig?.type === "approved" ? ApprovalEnum.APPROVED : ApprovalEnum.REJECTED)}
      />
    </section>
  );
}