import { ActionButton, BaseTable, Button, Card, HeaderMenu, Loading } from "@/components";
import { useState } from "react";
import { TbChevronRight } from "react-icons/tb";
import { ModalAction } from "./components";
import { useList } from "./hooks";
import { StaffAccessType } from "./types/StaffAccessType";

type StateType = {
    isOpen: boolean
    action: "update" | "delete" | "create" | string
    data: StaffAccessType | null
}

export default function StaffAccess() {

    const [modal, setModal] = useState<StateType>({
        isOpen: false,
        action: "create",
        data: null
    })

    const {data, isLoading, refetch} = useList()

    return (
        <>
            <section className="px-5 pt-2 flex flex-col">
                <HeaderMenu title="ADMINISTRATOR | STAFF ACCESS" />

                <Card>
                    <Card.Body className="flex-row justify-end items-center sticky top-[28px] z-[2] bg-white">
                        <Button color="primary" onClick={() => {
                            setModal({
                                isOpen: true,
                                action: "create",
                                data: null
                            })
                        }}>
                            CREATE NEW <TbChevronRight />
                        </Button>
                    </Card.Body>
                </Card>


                <BaseTable plain>
                    <thead className="!bg-black !text-white">
                        <tr>
                            <th>NO</th>
                            <th>CODE</th>
                            <th>EMPLOYEE</th>
                            <th>DEPARTEMEN</th>
                            <th>POSITION</th>
                            <th>ROLE</th>
                            <th>ACTION</th>
                        </tr>
                    </thead>

                    <tbody>
                        {isLoading ? (
                            <tr>
                                <td colSpan={7} className="text-center">
                                    <Loading loading={isLoading} />
                                </td>
                            </tr>
                        ) : data.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="text-center">
                                    No Data Available
                                </td>
                            </tr>
                        ) : (
                            data.map((item, index) => {
                                return (
                                    <tr key={index}>
                                        <td className="text-center">
                                            {index + 1}
                                        </td>
                                        <td>{item.employee_code}</td>
                                        <td>{item.employee_name}</td>
                                        <td>{item.department_name}</td>
                                        <td>{item.position_name}</td>
                                        <td>{item.payroll_role_name}</td>
                                        <td className="text-center flex justify-center">
                                            <ActionButton.Update permission="" onClick={() => {
                                                setModal({
                                                    isOpen: true,
                                                    action: "update",
                                                    data: item
                                                })
                                            }} />

                                            <ActionButton.Delete permission="" onClick={() => {
                                                setModal({
                                                    isOpen: true,
                                                    action: "delete",
                                                    data: item
                                                })
                                            }} />

                                        </td>
                                    </tr>
                                )
                            })
                        )
                        }
                    </tbody>
                </BaseTable>

            </section>

            {modal.isOpen && (
                <ModalAction
                    modal={modal}
                    setModal={setModal}
                    refetch={refetch}
                />
            )}
        </>
    )
}