import { useState } from "react";
import {
  BaseTable,
  Button,
  Card,
  ActionButton,
  HeaderMenu,
  TableFetching
} from "@/components"
import { TbChevronRight } from "react-icons/tb";
import { useGetListPeriodeSalary } from "./utils";
import { PeriodeSalaryListSchema } from "./types";
import { ModalDeletePeriodeSalary, ModalInputPeriodeSalary } from "./components";

type ModalConfigType = {
  show: boolean
  type: "create" | "update" | "delete"
  data: PeriodeSalaryListSchema | null
}

export const PeriodeSalaryListPage = () => {
  const getDataPeriodeSalary = useGetListPeriodeSalary();

  const [modalConfig, setModalConfig] = useState<ModalConfigType>({ show: false, type: "create", data: null })

  const isEmpty = getDataPeriodeSalary?.loading || getDataPeriodeSalary?.data?.payload?.length === 0

  return (
    <section className="px-5 pt-2 flex flex-col">
      <HeaderMenu title="ADMINISTRATOR | PERIODE SALARY"/>

      <Card>
        <Card.Body className="flex-row justify-end items-center sticky top-[28px] z-[2] bg-white">
          <Button color="primary" onClick={() => setModalConfig({ ...modalConfig, show: true })}>
            CREATE NEW <TbChevronRight />
          </Button>
        </Card.Body>

        <Card.Body>
          <BaseTable>
            <thead className="!bg-black !text-white">
              <tr>
                <th className="w-[100px]">NO</th>
                <th>PERIODE</th>
                <th>DESCRIPTION</th>
                <th className="w-[150px]">ACTION</th>
              </tr>
            </thead>
            <tbody>
              {isEmpty ? <TableFetching colSpan={4} loading={getDataPeriodeSalary?.loading} /> : getDataPeriodeSalary?.data?.payload?.map((item, index) => {
                return(
                  <tr key={index}>
                    <td className="text-center">{index + 1} </td>
                    <td>{item?.payroll_periode_name ?? "-"}</td>
                    <td>{item?.description ?? "-"}</td>
                    <td className="text-center flex justify-center">
                      <ActionButton.Update permission="" onClick={() => setModalConfig({ show: true, type: "update", data: item })} />  
                      <ActionButton.Delete permission="" onClick={() => setModalConfig({ show: true, type: "delete", data: item })} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </BaseTable>
        </Card.Body>
      </Card>

      {(modalConfig?.type === "create" || modalConfig?.type === "update") && modalConfig?.show && (
        <ModalInputPeriodeSalary
          show={modalConfig?.show}
          data={modalConfig?.data}
          onHide={() => setModalConfig({ show: false, type: "create", data: null })}
          refetch={getDataPeriodeSalary.refetch}
        />
      )}

      {modalConfig?.type === "delete" && modalConfig?.show && (
        <ModalDeletePeriodeSalary
          show={modalConfig?.show}
          data={modalConfig?.data}
          onHide={() => setModalConfig({ show: false, type: "create", data: null })}
          refetch={getDataPeriodeSalary.refetch}
        />
      )}
    </section>
  );
}