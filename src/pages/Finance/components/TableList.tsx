import { ActionButton, Modal, TableNumber } from "@/components";
import { useList } from "../hooks"
import { JournalList, MapJournalList, RegisterDateType } from "../types"
import moment from "moment";
import { IoCheckmarkCircle, IoCloseCircle, IoSendSharp } from "react-icons/io5";
import { convertNumber, getBasenamePath, useApi, useToggle } from "@/utils";
import { Fragment, useContext, useEffect, useRef, useState } from "react";
import { AuthContext } from "@/contexts";
import { generateLinkIframe, mapJournalList } from "../functions";
import { envList } from "@/configs";
import { SuccessFetch } from "@/types";
import { ModalDeleteJournal } from "./ModalDeleteJurnal";

export function TableList({
    data,
    paging,
    index,
    onChangeCheckbox,
    dateFrom,
    dateTo,
    refetch
}: {
    data: RegisterDateType,
    paging: ReturnType<typeof useList>["paging"];
    index: number
    onChangeCheckbox?: (index: number) => void
    dateFrom: string
    dateTo: string
    refetch: () => void
}) {

    return (
        <tr key={index}>
            <td>
                {TableNumber({
                    index: index,
                    dataLength: Number(paging?.limit) ?? 5,
                    pageCurrent: Number(paging?.page) ?? 1,
                    limit: Number(paging?.size) ?? 1,
                    totalData: Number(paging?.total) ?? 0
                })}
            </td>
            <td className="font-normal">
                <span className="pe-2">{data.data_source_code}</span>
                <span className="ps-4">{data.trx_code}</span>
            </td>

            <td>{moment(data.transaction_date).format("DD/MM/YYYY")}</td>

            <td>{data.trader}</td>

            <td>{data.reference_no}</td>

            <td>
                <section className="flex">
                    <div className="pe-1 text-lg">
                        {data.reconsiled ? (
                            <IoCheckmarkCircle color="#4dcb5b" />
                        ) : (
                            <IoCloseCircle color="red" />
                        )}
                    </div>
                    <div className="ps-4">{data.mrk}</div>
                </section>
            </td>

            <td>{data.memo}</td>

            <td>{data.location_name}</td>

            <td className="text-right">
                {data.position === 1 ? convertNumber(data.amount).intoCurrency : ""}
            </td>

            <td className="text-right text-red-500">
                {data.position === 2 ? convertNumber(data.amount).intoCurrency : ""}
            </td>

            <td className="text-center">
                <input
                    type="checkbox"
                    defaultChecked={data.checked}
                    className="checkbox checkbox-sm rounded-sm"
                    onChange={() => (onChangeCheckbox ? onChangeCheckbox(index) : null)}
                />
            </td>

            <td>
                <div className="flex items-center">
                    <ModalUpdate
                        data_source={data.data_source}
                        data_source_id={data.data_source_id}
                    />

                    {data.reconsiled ? null : (
                        <ModalDelete
                            data_source={data.data_source}
                            data_source_id={data.data_source_id}
                            dateFrom={dateFrom}
                            dateTo={dateTo}
                            transaction_date={data.transaction_date}
                            journalCode={data.journal_code}
                            refetch={refetch}
                        />
                    )}
                </div>
            </td>
        </tr>
    )
}


function ModalUpdate(props: {
    data_source: number
    data_source_id: number
}) {
    const { isActive, toggle } = useToggle(false)
    const { companyName } = getBasenamePath()
    const loading = useToggle(true)
    // const { refetch } = useContext(ModalContext)
    const { token } = useContext(AuthContext)
    const ref = useRef<HTMLIFrameElement | undefined>()

    const iframeUrl = generateLinkIframe({
        data_source: props.data_source,
        data_source_id: props.data_source_id,
        envList: envList.erp_url!,
        companyName,
        token
    })

    console.log(iframeUrl);
    

    const setToggle = () => {

        if (ref.current) {
            ref.current.contentWindow?.postMessage("message", "*")
        }

        toggle()
    }

    return (

        <>
            <button
                className="pe-4 rounded-full"
                title="Collapse"
                onClick={setToggle}
            >
                <IoSendSharp size={15} />
            </button>

            {isActive && (
                <Modal
                    isOpen
                    title="DETAIL"
                    closeModal={toggle}
                >
                    <Modal.Body className="py-8">
                        <iframe
                            src={`${iframeUrl}`}
                            // src={`${envList.erp_url}/${companyName}/iframe/spend-money-update/${props.data_source}/${props.data_source_id}/?token=${token}&permission=CR023`}
                            className="w-full h-full mt-[-50px]"
                            onLoad={loading.toggle}
                        />
                    </Modal.Body>
                </Modal>
            )}
        </>

    )
}

function ModalDelete(props: {
    data_source: number
    data_source_id: number
    dateFrom: string
    dateTo: string
    transaction_date: string
    journalCode: string
    refetch: () => void
}) {

    const api = useApi()
    const modalDelete = useToggle(false)
    const loading = useToggle(false)
    const [dataJournal, setDataJournal] = useState<MapJournalList[]>([])

    useEffect(() => {
        if (modalDelete.isActive) {
            loading.toggle()

            api
                .postForm("/journal/getjournaldata", {
                    StartDate: props.dateFrom,
                    EndDate: props.dateTo,
                    DataSource: props.data_source
                })
                .then((res: SuccessFetch<{ payload: JournalList[] }>) => {
                    const data = res?.data?.payload ?? []
                    setDataJournal(mapJournalList(data, props.data_source_id))
                })
                .catch(() => setDataJournal([]))
                .finally(() => setTimeout(loading.toggle, 800))
        }
    }, [modalDelete.isActive])


    return (
        <Fragment>
            <ActionButton.Delete
                onClick={modalDelete.toggle}
            />

            {modalDelete.isActive ? (
                <ModalDeleteJournal
                    loadingData={loading.isActive}
                    isOpen={modalDelete.isActive}
                    journalList={dataJournal[0]?.data?.data ?? []}
                    date={props.transaction_date}
                    journalCode={props.journalCode}
                    toggle={modalDelete.toggle}
                    refetchJournal={props.refetch}
                />
            ) : null}
        </Fragment>
    )
}