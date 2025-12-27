import { BaseTable, Card, HeaderMenu, Label, Loading, Select } from "@/components"
import { APPROVAL_OPTIONS } from "@/utils"
import { useState } from "react"
import { useList } from "./hooks"
import moment from "moment"
import { CreateApproval } from "./components"

export const ApprovalSalary = () => {

    const [approval, setApproval] = useState<string>("1")
    const { data, isLoading, refetch } = useList({ approve_status: approval })

    return (
        <section className="px-5 pt-2 flex flex-col">
            <HeaderMenu title="TRANSACTION | APPROVAL SALARY" />

            <Card>
                <Card.Body>
                    <div className="flex lg:grid-cols-2 gap-[30%] justify-between">
                        <div className="w-full">
                            <div className="flex-col items-center mt-3">
                                <div className="justify-end lg:flex items-center">
                                    <Label className="mr-2">APPROVAL</Label>
                                    <Select
                                        className="lg:w-[200px]"
                                        placeholder="Select Approval"
                                        options={APPROVAL_OPTIONS}
                                        value={APPROVAL_OPTIONS.find(
                                            (item) => item.value === approval
                                        )}
                                        onChange={(e) =>
                                            setApproval(e?.value as string)
                                        }
                                    />
                                </div>
                            </div>
                        </div>
                    </div>



                    <div className="overflow-x-auto mt-[50px] border border-gray">
                        <BaseTable className="!border-spacing-0">
                            <thead className="!bg-black !text-white text-center">
                                <tr>
                                    <td>NO</td>
                                    <td colSpan={2}>SALARY ID</td>
                                    <td>PERIODE</td>
                                    <td>DATE START</td>
                                    <td>DATE END</td>
                                </tr>
                            </thead>
                            <tbody>
                                {isLoading || !data.length ? (
                                    <tr>
                                        <td colSpan={6}>
                                            <Loading
                                                loading={isLoading}
                                                errorText="No data available"
                                            />
                                        </td>
                                    </tr>
                                ) : data.map((item, key) => (
                                    <tr key={key}>
                                        <td>{key + 1}</td>
                                        <td>
                                            <CreateApproval
                                                data={item}
                                                refetch={refetch}
                                            />
                                        </td>
                                        <td >{item.trx_code}</td>
                                        <td >{item.payroll_periode_name}</td>
                                        <td>{moment(item.periode_start).format("DD/MM/YYYY")}</td>
                                        <td>{moment(item.periode_end).format("DD/MM/YYYY")}</td>
                                    </tr>
                                ))}
                            </tbody>

                        </BaseTable>

                    </div>
                </Card.Body>
            </Card>
        </section>
    )
}