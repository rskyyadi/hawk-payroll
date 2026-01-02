import { Select } from "@/components"
import { useDropdownDepartement, useDropdownPeriode, useDropdownSalaryId } from "@/hooks"
import { BaseSalaryParams } from "@/pages/BaseSalary/types"
import { useDivisi } from "@/utils"

export function Filter({
    filter,
    setFilter
}: {
    filter: BaseSalaryParams,
    setFilter: React.Dispatch<React.SetStateAction<BaseSalaryParams>>
}) {

     const getDataSalaryId = useDropdownSalaryId()
    const getDataDepartement = useDropdownDepartement({ withAllData: true })
    const getDataPeriode = useDropdownPeriode({ withAllData: true })
    const getDivisi = useDivisi()

    return (
        <div className="flex justify-between items-start">
                            <div>
                                <Select
                                    label="SALARY ID"
                                    placeholder="Select department"
                                    className="lg:w-[400px] md:w-full me-2"
                                    width={true}
                                    isLoading={getDataSalaryId?.loading}
                                    options={getDataSalaryId?.data}
                                    value={getDataSalaryId?.data?.find((item) => item?.value === filter.payroll_create_salary_id)}
                                    onChange={(e) => setFilter({ ...filter, payroll_create_salary_id: e?.value })}
                                />
                            </div>


                            <div className="flex gap-2 justify-end">
                                <Select
                                    label="DEPARTMENT"
                                    placeholder="Select department"
                                    className="lg:w-[200px] md:w-full me-2"
                                    width={true}
                                    isLoading={getDataDepartement?.loading}
                                    options={getDataDepartement?.data}
                                    value={getDataDepartement?.data?.find((item) => item.value === String(filter?.department_id))}
                                    onChange={(e) => setFilter({ ...filter, department_id: Number(e?.value) })}
                                />
                                <Select
                                    label="DIVISI"
                                    placeholder="Select position"
                                    className="lg:w-[200px] md:w-full me-2"
                                    width={true}
                                    isLoading={getDivisi?.isLoadingDivisi}
                                    options={getDivisi?.dataDivisi}
                                    value={getDivisi?.dataDivisi?.find((item) => item.value === String(filter?.divisi_id))}
                                    onChange={(e) => setFilter({ ...filter, divisi_id: Number(e?.value) })}
                                />
                                <Select
                                    label="PERIODE"
                                    placeholder="Select periode"
                                    className="lg:w-[200px] md:w-full me-2"
                                    width={true}
                                    isLoading={getDataPeriode?.loading}
                                    options={getDataPeriode?.data}
                                    value={getDataPeriode?.data?.find((item) => item.value === String(filter?.payroll_period_id))}
                                    onChange={(e) => setFilter({ ...filter, payroll_period_id: Number(e?.value) })}
                                />
                            </div>
                        </div>
    )
}