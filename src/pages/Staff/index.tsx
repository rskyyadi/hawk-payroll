import { FooterMenu, HeaderMenu } from "@/components/widgets"
import { useHandleAuth, useJobPosition, useMainLocation, usePermission } from "@/utils"
import { Fragment, useEffect, useState } from "react"
import { PersonalList } from "./types"
import { useColumnConfig, useExportList, useExportPdf, useList } from "./hooks"
import { useDepartement } from "../RecordTask/hooks"
import { defaultValue, exportExcel } from "./functions"
import { BaseTable, Button, Card, Input, Loading, Select, TableHeaderSort, TableNumber } from "@/components"
import { debounce } from "lodash"
import FilterTable from "./components/FilterTable"
import { FaSearch } from "react-icons/fa"
import { restrictedData } from "./vars"
import { PaginationData } from "@/components/navigations/PaginationData"
import { FilterPaginationType } from "@/types"
import { Delete, IsActive, Update } from "./components"


interface PaginationState extends FilterPaginationType {
    department?: string
    jobpos?: string
    location?: string
    sort?: string
}


type headerState = { title: string; sort: boolean; align?: "left" | "right" }
export default function Staff() {

    const { userTokenData } = useHandleAuth()
    const userToken = userTokenData()

    const [searchData, setSearchData] = useState<any | undefined>({
        department: "",
        jobpos: "",
        location: userToken?.location_id ? userToken?.location_id.toString() : undefined
    })
    const permission = usePermission(["CR01"])


    const default_pagination_value = {
        page: 1,
        limit: 10,
        total: 0,
        pages: 1,
        size: 0,
        keyword: "",
        department: "",
        jobpos: "",
        location: userToken?.location_id ? userToken?.location_id.toString() : undefined,
    }

    const { dataDepartement, isLoadingDepartement } = useDepartement()
    const { dataJobPosition, isLoadingJobPosition } = useJobPosition()
    const { dataMainLocation, isLoadingMainLocation } = useMainLocation()
    const { dataColumn, refetchColumn } = useColumnConfig()

    const [pagination, setPagination] = useState<PaginationState>(
        default_pagination_value
    )
    const { data, isLoading, paging, refetch } = useList({
        ...pagination,
        onSuccess: (data) => {
            setPagination({
                ...pagination,
                total: data.total,
                pages: data.pages,
                size: data.size
            })
        }
    })
    const employees = useExportList()
    const exportPdf = useExportPdf({ data: employees.data })


    const onDebounce = debounce((e: any) =>
        setPagination((prev) => {
            return { ...prev, keyword: e.target.value }
        })
    )
    const dataList: PersonalList[] = data.items
    const dataFillter = defaultValue(dataColumn)

    const [header, setHeader] = useState<headerState[]>([])

    const sortMapping: Record<string, string> = {
        "ID": "employee_code",
        "NAME": "employee_name",
        "NUMBER OF NATIONALITY ID": "no_nationality",
        "RELIGION": "religion_name",
        "HANDPHONE": "hp",
        "EMAIL": "email",
        "COUNTRY": "country",
        "PROVINCE": "province",
        "REGENCY": "regency",
        "SUBDISTRICT": "subdistrict",
        "VILLAGE": "village",
        "ADDRESS": "address",
        "DEPARTMENT": "department",
        "DIVISI": "divisi",
        "GENDER": "gender",
        "BANK": "bank",
        "ACCOUNT BANK NAME": "account_bank"
    }

    const handleSort = (item: string, sortType: string) => {
        const sortParam = sortMapping[item]
            ? `${sortMapping[item]}:${sortType}`
            : ""
        setPagination({ ...pagination, sort: sortParam, page: 1 })
    }

    const countTrueValues = (obj: Record<string, boolean | undefined>): number => {
        return Object.values(obj).filter(value => value === true).length;
    }

    const trueCount = countTrueValues(dataFillter);

    useEffect(() => {
        var dataHeader: any = [
            { title: "ID", sort: true },
            { title: "NAME", sort: true },
        ]
        dataFillter.nomorNationalId && dataHeader.push({ title: "NUMBER OF NATIONALITY ID", sort: true })
        dataFillter.religion && dataHeader.push({ title: "RELIGION", sort: true })
        dataFillter.handphone && dataHeader.push({ title: "HANDPHONE", sort: true })
        dataFillter.email && dataHeader.push({ title: "EMAIL", sort: true })
        dataFillter.country && dataHeader.push({ title: "COUNTRY", sort: true })
        dataFillter.province && dataHeader.push({ title: "PROVINCE", sort: true })
        dataFillter.regency && dataHeader.push({ title: "REGENCY", sort: true })
        dataFillter.subdistrict && dataHeader.push({ title: "SUBDISTRICT", sort: true })
        dataFillter.village && dataHeader.push({ title: "VILLAGE", sort: true })
        dataFillter.address && dataHeader.push({ title: "ADDRESS", sort: true })
        dataFillter.departement && dataHeader.push({ title: "DEPARTEMENT", sort: true })
        dataFillter.divisi && dataHeader.push({ title: "DIVISI", sort: true })
        dataFillter.gender && dataHeader.push({ title: "GENDER", sort: true })
        dataFillter.employeeStatus && dataHeader.push({ title: "EMPLOYEE STATUS", sort: true })
        dataFillter.bank && dataHeader.push({ title: "BANK", sort: true })
        dataFillter.branch && dataHeader.push({ title: "BRANCH", sort: true })
        dataFillter.accountBankName && dataHeader.push({ title: "ACCOUNT BANK NAME", sort: true })

        setHeader(dataHeader)
        // eslint-disable-next-line  
    }, [dataColumn])

    return (
        <section className="min-h-screen flex flex-col mt-2 mx-3">
            <HeaderMenu title="REGISTER STAFF" />

            <div className="sticky top-[60px] py-4 z-[2] bg-white ">
                <Card>
                    <Card.Body>
                        <div className="lg:flex lg:justify-between lg:items-end">
                            <div className="flex gap-2 mb-3 items-center">
                                <div>
                                    <Input
                                        label="SEARCH"
                                        className="lg:w-[300px] md:w-full"
                                        placeholder="Search data..."
                                        onChange={onDebounce}
                                    />
                                </div>
                                <div className="mt-8">
                                    <FilterTable dataList={dataColumn} refetch={refetchColumn} />
                                </div>
                            </div>
                            <div className="flex items-end mb-4 justify-between gap-1">
                                {/* <Create permission={permission?.canCreate} /> */}
                                <Select
                                    label="DEPARTMENT"
                                    placeholder="Select department"
                                    className="lg:w-[200px] md:w-full me-2"
                                    width={true}
                                    isLoading={isLoadingDepartement}
                                    options={[{ label: "ALL", value: "" }, ...dataDepartement]}
                                    value={dataDepartement.find(
                                        (item) => item.value === searchData?.department) ??
                                        { label: "ALL", value: "" }}
                                    onChange={(e) =>
                                        setSearchData({ ...searchData, department: e?.value })
                                    }
                                />
                                <Select
                                    label="JOB POSITION"
                                    placeholder="Select job position"
                                    className="lg:w-[200px] md:w-full me-2"
                                    width={true}
                                    isLoading={isLoadingJobPosition}
                                    options={[{ label: "ALL", value: "" }, ...dataJobPosition]}
                                    value={
                                        dataJobPosition.find((item) => item.value === searchData?.jobpos) ??
                                        { label: "ALL", value: "" }
                                    }
                                    onChange={(e) =>
                                        setSearchData({ ...searchData, jobpos: e?.value })
                                    }
                                />
                                <Select
                                    label="MAIN LOCATION"
                                    placeholder="Select main location"
                                    className="lg:w-[200px] md:w-full me-2"
                                    width={true}
                                    isDisabled
                                    isLoading={isLoadingMainLocation}
                                    options={[{ label: "ALL", value: "" }, ...dataMainLocation]}
                                    value={dataMainLocation.find(
                                        (item) => item.value.toString() === searchData?.location.toString())}
                                    onChange={(e) =>
                                        setSearchData({ ...searchData, location: e?.value })
                                    }
                                />
                                <Button
                                    type="button"
                                    color="primary"
                                    className="!rounded-lg"
                                    onClick={() => {
                                        setPagination((prev) => {
                                            return {
                                                ...prev,
                                                department: searchData?.department,
                                                jobpos: searchData?.jobpos,
                                                location: searchData?.location
                                            }
                                        })
                                    }}>
                                    <FaSearch />
                                </Button>
                            </div>
                        </div>
                    </Card.Body>
                </Card>
            </div>
            <div className="overflow-auto max-h-[calc(100svh-620px)]">
                <BaseTable className="border-collapse w-full">
                    <thead className="sticky top-50 p-1 z-[2] ">
                        <tr>
                            <th>NO</th>
                            <TableHeaderSort
                                title={header}
                                onSort={(item, sortType) => handleSort(item, sortType)}
                            />
                            <th className="w-[100px]">ACTION</th>
                        </tr>
                    </thead>

                    <tbody>
                        {isLoading || dataList.length === 0 ? (
                            <tr>
                                <td colSpan={9} className="text-center">
                                    <Loading
                                        loading={isLoading}
                                        errorText="No data available"
                                    />
                                </td>
                            </tr>
                        ) : (
                            <Fragment>
                                {dataList.map((item, key) => {
                                    // Vars
                                    const isRestricted: boolean = Boolean(
                                        restrictedData.find((i) => i === item.employee_code)
                                    )

                                    return (
                                        <tr className="font-normal" key={key}>
                                            <td>
                                                {TableNumber({
                                                    dataLength: paging?.limit ?? 5,
                                                    pageCurrent: paging?.page ?? 1,
                                                    index: key,
                                                    limit: paging?.size ?? 1,
                                                    totalData: paging?.total ?? 0
                                                })}
                                            </td>
                                            <td>{item.employee_code}</td>
                                            <td>{item.employee_name}</td>
                                            {dataFillter.nomorNationalId && (
                                                <td>{item.nomor}</td>
                                            )}
                                            {dataFillter.religion && (
                                                <td>{item.religion_name}</td>
                                            )}
                                            {dataFillter.handphone && (
                                                <td>{item.handphone}</td>
                                            )}
                                            {dataFillter.email && <td>{item.email}</td>}
                                            {dataFillter.country && (
                                                <td>{item.country_name}</td>
                                            )}
                                            {dataFillter.province && (
                                                <td>{item.province_name}</td>
                                            )}
                                            {dataFillter.regency && (
                                                <td>{item.regency_name}</td>
                                            )}
                                            {dataFillter.subdistrict && (
                                                <td>{item.subdistrict_name}</td>
                                            )}
                                            {dataFillter.village && (
                                                <td>{item.village_name}</td>
                                            )}
                                            {dataFillter.address && <td>{item.address}</td>}
                                            {dataFillter.departement && (
                                                <td>{item.department_name}</td>
                                            )}
                                            {dataFillter.divisi && (
                                                <td>{item.divisi_name}</td>
                                            )}
                                            {dataFillter.gender && <td>{item.gender}</td>}
                                            {dataFillter.employeeStatus && (
                                                <td>{item.employee_status_name}</td>
                                            )}
                                            {dataFillter.bank && <td>{item.bank_name}</td>}
                                            {dataFillter.branch && <td>{item.branch}</td>}
                                            {dataFillter.accountBankName && (
                                                <td>{item.account_number}</td>
                                            )}
                                            <td className="flex">
                                                {/* {
                                                
                                                !isRestricted && (
                                                    <Detail
                                                        permission={permission?.canRead}
                                                        id={item}
                                                    />
                                                )} */}

                                                {!isRestricted && (
                                                    <Fragment>
                                                        <Update
                                                            employeeId={item.employee_id as number}
                                                        />
                                                        <Delete
                                                            id={item}
                                                            refetch={refetch}
                                                        />
                                                        <IsActive
                                                            permission={permission?.canSoftDelete}
                                                            id={item}
                                                            refetch={refetch}
                                                        />
                                                    </Fragment>
                                                )}
                                            </td>
                                        </tr>
                                    )
                                })}
                            </Fragment>
                        )}
                    </tbody>

                    <tbody style={{ border: "none" }} className="!border-none">
                        <tr>
                            <td colSpan={4 + trueCount} className="border-0 !border-none !p-0" style={{ border: "none", padding: 0 }}>
                                <Card className="mt-5">
                                    <Card.Body>
                                        <div className="mt-[-20px]">
                                            <PaginationData
                                                data={{
                                                    pagination_data: {
                                                        size: paging?.size ?? 1
                                                    }
                                                }}
                                                pagination={pagination}
                                                setPagination={setPagination}
                                            />
                                        </div>
                                    </Card.Body>
                                </Card>
                            </td>
                        </tr>
                    </tbody>
                </BaseTable>
            </div>

            <div className="mt-5">
                <FooterMenu
                    export={{
                        actiontype: "export",
                        onClick: () =>
                            exportExcel({
                                data: data.items
                            })
                    }}
                    pdf={{
                        actiontype: "pdf",
                        onClick: exportPdf.handleExportPdf
                    }}
                    hasCancelButton
                />
            </div>
        </section>

    )
}