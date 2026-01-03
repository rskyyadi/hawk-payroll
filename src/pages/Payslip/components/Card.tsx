import { convertNumber, useHandleAuth } from "@/utils";
import { ViewDataPaymentType } from "../types/PayslipType";
import { Logo } from "@/assets";
import moment from "moment";
import { useCompanyStore } from "../store/paySlipStore";

export function Card({
    data
}: {
    data: ViewDataPaymentType
}) {

    if (!data || !data.data_header || data.data_header.length === 0) {
        return null
    }

    // store
    const { company} = useCompanyStore()

    const paymentHeader = data.data_header[0]

    const handleAuth = useHandleAuth()
    const tokenData = handleAuth.userTokenData()

    const flatDetails = data.data_detail.flat()

    const grouped = flatDetails.reduce(
        (acc, item) => {
            if (item.payroll_type === 1) {
                acc.income.push(item)
            } else if (item.payroll_type === 2) {
                acc.deduction.push(item)
            }
            return acc
        },
        {
            income: [] as typeof flatDetails,
            deduction: [] as typeof flatDetails
        }
    )

    const income = grouped.income.map(item => ({
        label: item.payroll_component_name,
        amount: Number(item.amount_component)
    }))

    const deduction = grouped.deduction.map(item => ({
        label: item.payroll_component_name,
        amount: Number(item.amount_component)
    }))


    const totalIncome = income.reduce((a, b) => a + b.amount, 0)
    const totalDeduction = deduction.reduce((a, b) => a + b.amount, 0)
    const takeHomePay = totalIncome - totalDeduction

    return (
        <div className="flex justify-center ">
            <div
                className="bg-white w-[900px] p-6 text-sm text-black m-5"
                style={{
                    border: "2px solid black",
                    boxSizing: "border-box"
                }}
            >

                {/* COMPANY INFO */}
                <div className="flex gap-6 border-b bg-black text-white pb-4 mb-4">
                    <div className="w-[120px] h-[90px] border border-black flex items-center justify-center font-bold">
                        <img
                            src={Logo}
                            alt="Logo"
                            width={100}
                        />
                    </div>

                    <div className="mt-7">
                        <p className="font-bold text-base">
                            {tokenData?.company_name}
                        </p>
                        <p>
                            {[
                                company?.address,
                                company?.subdistrict_name,
                                company?.regency_name,
                                company?.province_name,
                                company?.country_name
                            ]
                                .filter(Boolean)
                                .join(", ") || "-"
                            }

                        </p>
                    </div>
                </div>

                {/* TITLE */}
                <h2 className="text-center font-bold mb-4 text-lg">
                    PAYSLIP
                </h2>

                {/* EMPLOYEE INFO */}
                <div className="grid grid-cols-2 gap-10 mb-6 text-sm">
                    {/* LEFT */}
                    <div className="space-y-2">
                        <div className="grid grid-cols-[140px_1fr]">
                            <span className="font-semibold">EMPLOYEE ID</span>
                            <span>: {paymentHeader?.employee_code}</span>
                        </div>

                        <div className="grid grid-cols-[140px_1fr]">
                            <span className="font-semibold">NAME</span>
                            <span>: {paymentHeader?.employee_name}</span>
                        </div>

                        <div className="grid grid-cols-[140px_1fr]">
                            <span className="font-semibold">DEPARTMENT</span>
                            <span>: {paymentHeader?.department_name}</span>
                        </div>

                        <div className="grid grid-cols-[140px_1fr]">
                            <span className="font-semibold">POSITION</span>
                            <span>: {paymentHeader?.job_position_name}</span>
                        </div>
                    </div>

                    {/* RIGHT */}
                    <div className="space-y-2">
                        <div className="grid grid-cols-[120px_1fr]">
                            <span className="font-semibold">DATE</span>
                            <span>: {moment(paymentHeader?.transaction_date).format("DD/MM/YYYY")}</span>
                        </div>

                        <div className="grid grid-cols-[120px_1fr]">
                            <span className="font-semibold">PAYMENT ID</span>
                            <span>: {paymentHeader?.trx_code}</span>
                        </div>
                    </div>
                </div>


                {/* INCOME */}
                <div className="border border-black mb-4">
                    <div className="bg-black text-white px-3 py-1 font-bold border-b border-black">
                        INCOME
                    </div>

                    <div className="px-4 py-2 space-y-1">
                        {income?.map((item, i) => (
                            <div
                                key={i}
                                className="flex justify-between"
                            >
                                <span>{item.label}</span>
                                <span>
                                    {convertNumber(item.amount ?? 0).intoCurrency},-
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* DEDUCTION */}
                <div className="border border-black mb-4">
                    <div className="bg-black text-white px-3 py-1 font-bold border-b border-black">
                        DEDUCTION
                    </div>

                    <div className="px-4 py-2 space-y-1">
                        {deduction?.map((item, i) => (
                            <div
                                key={i}
                                className="flex justify-between"
                            >
                                <span>{item.label}</span>
                                <span>
                                    {convertNumber(item.amount ?? 0).intoCurrency},-
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* TAKE HOME PAY */}
                <div className="border bg-black text-white p-4 flex justify-between font-bold text-base mb-10">
                    <span>TAKE HOME PAY</span>
                    <span>{convertNumber(takeHomePay ?? 0).intoCurrency}</span>
                </div>

                <div className="flex justify-between mt-16">
                    <div className="text-center w-[260px]">
                        <p className="mb-20 font-semibold">
                            HUMAN RESOURCES MANAGER
                        </p>

                        <div className="border-t border-dashed border-black pt-2"></div>

                    </div>

                    <div className="text-center w-[260px]">
                        <p className="mb-20 font-semibold">
                            EMPLOYEE
                        </p>

                        <div className="border-t border-dashed border-black"></div>

                        <div className="mt-4 italic">
                            {paymentHeader?.employee_name}
                        </div>

                    </div>
                </div>


            </div>
        </div>
    )
}