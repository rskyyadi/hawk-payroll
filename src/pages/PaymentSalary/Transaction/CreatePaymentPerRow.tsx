import { Card, FooterMenu, HeaderMenu, Loading } from "@/components";
import { FormSection } from "../components/paymentSalaryPerRow/FormSection";
import { PaymentSalaryFormType, PaymentSalarySchema } from "../schemas/paymentSalarySchema";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate, useParams } from "react-router";
import { useListDataSalary } from "../hooks/useListDataSalary";
import moment from "moment";
import { PaymentSalaryType } from "../types/PaymentSalaryTypes";
import { useGenerateCode } from "../hooks/useGetCode";
import { useEffect } from "react";
import { JurnalModal } from "../components/paymentSalaryPerRow/JurnalModal";
import { useCoreApi } from "@/utils";
import { mapFinalData } from "../utils/mapFinalData";
import toast from "react-hot-toast";

export default function CreatePaymentPerRow() {

    // params
    const { payroll_create_salary_id, employee_id } = useParams()

    // Hooks
    const { data, isLoading } = useListDataSalary({ payroll_create_salary_id: Number(payroll_create_salary_id), employee_id: Number(employee_id) })

    return (
        <section className="px-5 pt-2 flex flex-col">
            <HeaderMenu title="TRANSACTION | PAYMENT SALARY" />

            <section className="mb-2">
                {isLoading
                    ? <Loading loading={isLoading} />
                    : <DataForm data={data} />
                }
            </section>
        </section>
    )
}

function DataForm({
    data
}: {
    data: PaymentSalaryType
}) {

    const api = useCoreApi();
    const navigate = useNavigate()

    // form
    const method = useForm<PaymentSalaryFormType>({
        resolver: yupResolver(PaymentSalarySchema),
        defaultValues: {
            payroll_create_salary_id: data.data_header[0]?.payroll_create_salary_id?.toString() ?? "",
            transaction_date: moment().format("YYYY-MM-DD"),
            employee_id: data.data_header[0]?.employee_id?.toString() ?? "",
            employee_name: data.data_header[0]?.employee_name ?? "",
            trx_code: "",
            location_id: data.data_header[0]?.location_id?.toString() ?? "",
            location_name: data.data_header[0]?.location_name ?? "",
            salary_code: data.data_header[0]?.trx_code ?? "",
            coa_payroll_id: "",
            details: data.component.map((item) => ({
                payroll_create_salary_id: item.payroll_create_salary_id.toString(),
                employee_id: data.data_header[0]?.employee_id.toString(),
                payroll_component_id: item.payroll_component_id.toString(),
                payroll_type: item.payroll_type.toString(),
                coa_component_id: item.coa_id.toString(),
                payroll_component_name: item.payroll_component_name,
                coa_code: item.coa_code,
                coa_name: item.coa_name,
                project_id: "",
                memo: "",
                amount_component: item.amount,
                divisi_id: data.data_header[0]?.divisi_id?.toString(),
                department_id: data.data_header[0]?.department_id?.toString(),
                job_position_id: data.data_header[0]?.job_position_id?.toString(),
                payroll_periode_id: data.data_header[0]?.payroll_periode_id?.toString()
            }))
        }
    })

    // hooks
    const { data: code } = useGenerateCode({ date: method.watch("transaction_date") ?? "" })

    useEffect(() => {
        if (!code) return

        method.setValue("trx_code", code)

        const details = method.getValues("details")

        details?.forEach((_, index) => {
            method.setValue(
                `details.${index}.memo`,
                `PAYMENT SALARY #${code}`
            )
        })
    }, [code])


    const onSubmit = (value: PaymentSalaryFormType) => {

        const payloadItem = mapFinalData(value)

        const data = [
            {
                header: payloadItem.header,
                details: payloadItem.details
            }
        ]

        console.log(data);
        

        return new Promise<void>((resolve) => {
            toast.promise(
                api.post("/payroll-transaction-payment-salary", data),
                {
                    loading: "Loading...",
                    success: (res) => res.data.message,
                    error: (err) => err.response.data.message ?? err.response.message
                }
            ).then(() => {
                navigate(-1)
            }).catch(() => {
            }).finally(resolve)
        })
    }


    return (
        <FormProvider {...method}>
            <Card>
                <Card.Body>
                    <FormSection
                        onSubmit={method.handleSubmit(onSubmit, (err) => console.log(err))}
                    />
                </Card.Body>
            </Card>

            <div className="mt-3">
                <FooterMenu
                    customElement={{
                        journal: (
                            <JurnalModal />
                        ),
                    }}
                />
            </div>
        </FormProvider>
    )
}