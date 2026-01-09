import { Fragment, useEffect, useState } from "react";
import {
BaseTable,
Button,
Card,
Input, Modal,
ActionButton,
Loading,
HeaderMenu,
Label,
Select,
NumberInput
} from "@/components";
import * as yup from "yup"
import { TbChevronRight } from "react-icons/tb";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useToggle, useCoreApi } from "@/utils";
import { useComponentList } from "./utils/useComponentList";
import { ComponentSalaryForm } from "./types/ComponentSalaryTypes";
import { useGetListPeriodeSalary } from "../PeriodeSalary/utils";
import { getTypeLabel, TYPE_COMPONENT_OPTION } from "./utils/typeOption";
import { useCoaList } from "./utils/useCoaList";

export default function ComponentSalary() {
    const { data, isLoading, refetch } = useComponentList();
    const [editData, setEditData] = useState<ComponentSalaryForm | null>(null);
    const { isActive, toggle:toggleIsactive } = useToggle(false);
    const modalDelete = useToggle(false);
    const [selectedItem, setSelectedItem] = useState<ComponentSalaryForm>({
        payroll_component_id:0,
        payroll_component_code:"",
        payroll_component_name:"",
        payroll_period_id:0,
        description:"",
        coa_id:0,
        payroll_type:2,
    });
    let number = 1

    return (
        <section className="px-5 pt-2 flex flex-col">
            <HeaderMenu title="ADMINISTRATOR | COMPONENT SALARY"/>

            <Card>
                <Card.Body className="flex-row justify-end items-center sticky top-[28px] z-[2] bg-white">
                    <Button color="primary" onClick={()=>{
                        setEditData(null);
                        toggleIsactive()
                    }}>
                        CREATE NEW <TbChevronRight />
                    </Button>
                </Card.Body>

                <Card.Body>
                    
                    <BaseTable>
                        <thead className="!bg-black !text-white">
                            <tr>
                                <th className="w-[100px] text-center">NO</th>
                                <th>CODE</th>
                                <th>COMPONENT SALARY</th>
                                <th>PERIOD</th>
                                <th>TYPE</th>
                                <th>ACCOUNT EXPENSES</th>
                                <th>DESCRIPTION</th>
                                <th className="w-[150px]">ACTION</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? ( 
                                <tr>
                                    <td colSpan={8} className="text-center">
                                        <Loading loading={isLoading} />
                                    </td>
                                </tr>
                            ) : data.payload.length === 0 ? (
                                <tr>
                                    <td colSpan={8} className="text-center">
                                        No Data Available
                                    </td>
                                </tr>
                            ) : (
                                    data.payload.map((item,index) => {
                                        return(
                                            <tr key={index}>
                                                <td className="text-center">
                                                {number++} 
                                                </td>
                                                <td className="text-center">{item.payroll_component_code}</td>
                                                <td>{item.payroll_component_name}</td>
                                                <td>{item.payroll_periode_name}</td>
                                                <td>{getTypeLabel(item.payroll_type.toString())}</td>
                                                <td>{item.coa_code} - {item.coa_name}</td>
                                                <td>{item.description}</td>
                                                <td className="text-center flex justify-center">
                                                    <ActionButton.Update permission="" onClick={()=>{
                                                        setEditData({
                                                            payroll_component_id:item.payroll_component_id,
                                                            payroll_component_code: item.payroll_component_code,
                                                            payroll_component_name: item.payroll_component_name,
                                                            payroll_period_id:item.payroll_period_id,
                                                            coa_id:item.coa_id,
                                                            payroll_type:item.payroll_type,
                                                            description: item.description,
                                                           
                                                        });
                                                        toggleIsactive()
                                                    }} />
                                                    
                                                    <ActionButton.Delete permission=""  onClick={()=>{
                                                        setSelectedItem({
                                                            payroll_component_id:item.payroll_component_id,
                                                            payroll_component_code: item.payroll_component_code,
                                                            payroll_component_name: item.payroll_component_name,
                                                            payroll_period_id:item.payroll_period_id,
                                                            coa_id:item.coa_id,
                                                            payroll_type:item.payroll_type,
                                                            description: item.description,
                                                        });
                                                        modalDelete.toggle()
                                                    }} />
                                                
                                                </td>
                                            </tr>
                                        )
                                    })
                                )    
                        }
                        </tbody>
                    </BaseTable>
                </Card.Body>
            </Card>

            {isActive && (
                <CreateModal
                    toggle={toggleIsactive}
                    refetch={refetch}
                    mode={editData ? "edit" : "create"}
                    initialData={editData ?? undefined}
                />
            )}

            {modalDelete.isActive && (
                <ModalDelete
                    data={selectedItem}
                    modalState={modalDelete}
                    onSuccess={refetch}
                />
            )}

        </section>
    );

}


interface CreateModalProps{
    toggle: () => void
    refetch: () => void
    mode: "create" | "edit";
    initialData?: ComponentSalaryForm;
}



function CreateModal({
    toggle,
    refetch,
    mode,
    initialData,
}: CreateModalProps) {
    const api = useCoreApi();
    const {loading:loadingPeriod, dropdown:dropdownPeriod} = useGetListPeriodeSalary()
    const {isLoading:loadingCoa, dropdown:dropdownCoa} = useCoaList()

    const defaultValues: ComponentSalaryForm = {
        payroll_component_code: initialData?.payroll_component_code ?? '',
        payroll_component_name: initialData?.payroll_component_name ?? '',
        payroll_period_id:initialData?.payroll_period_id ?? 0,
        coa_id:initialData?.coa_id ?? 0,
        payroll_type:initialData?.payroll_type ?? 1,
        description: initialData?.description ?? "",
    };
    const validationSchema = yup.object().shape({
        payroll_component_code: yup.string().label("Component code").required(),
        payroll_component_name: yup.string().label("Component name").required(),
        payroll_period_id: yup.number().label("Period").required(),
        coa_id: yup.number().label("Account").required(),
        payroll_type:yup.number().label("Type").required(),
        description: yup.string().label("Description").required(),
    })

    const methods = useForm<ComponentSalaryForm>({
        defaultValues,
        resolver: yupResolver(validationSchema),
    });
    const {control, reset} = methods

    const onSubmit = (value: ComponentSalaryForm) => {
        return new Promise<void>((resolve) => {
          toast.promise(
            api.post("/payroll-component/save", value),
            {
              loading: "Loading...",
              success: (res) => res.data.message,
              error: (err) => err.response.data.message ?? err.response.message
            }
          ).then(() => {
            toggle()
            refetch()
          }).catch(() => {}).finally(resolve)
        })
      }

    useEffect(() => {
        if (mode === "create") {
            reset({
                description: "",
                payroll_component_code: "00",
                payroll_component_name: "",

            });
        }
    
        if (mode === "edit" && initialData) {
            reset(initialData);
        }
    }, [mode, initialData, reset]);
    
    return(
        <Modal isOpen title={`${mode === "edit" ? "EDIT" : "CREATE"} COMPONENT SALARY`} size="md" closeModal={toggle}>
        
          <form onSubmit={methods.handleSubmit(onSubmit)}>
            <Modal.Body>

                <table className="table">
                    <tbody>
                    <Controller
                            control={control}
                            name="payroll_component_code"
                            render={({ field, fieldState }) => 
                                <tr>
                                <td><Label text="CODE" error={Boolean(fieldState.error)} /></td>
                                <td>
                                    <NumberInput
                                        {...field}
                                        placeholder="Input Code"
                                        error={fieldState.error?.message}
                                        thousandSeparator={false}
                                        decimalScale={0}
                                        allowNegative={false}
                                        onValueChange={(values) => {
                                            const numInput = values.value; // string numeric, no separator

                                            if (!numInput) {
                                                field.onChange("");
                                                return;
                                            }

                                            if (numInput.length === 1) {
                                                field.onChange(numInput.padStart(2, "0")); // 1 → 01
                                            } else {
                                                field.onChange(numInput); // ≥ 2 digit → apa adanya
                                            }
                                        }}
                                    />
                                </td>
                                </tr>
                            }
                        />

                        <Controller
                            control={control}
                            name="payroll_component_name"
                            render={({ field, fieldState }) => 
                                <tr>
                                <td><Label text="COMPONENT SALARY" error={Boolean(fieldState.error)} /></td>
                                <td>
                                    <Input
                                        {...field}
                                        placeholder="Input Name"
                                        value={field.value.toUpperCase() ?? ""}
                                        error={fieldState.error?.message}
                                        onChange={(e) => {
                                            const value = e.target.value;
                                            field.onChange(value ? value.toUpperCase() : value);
                                        }}
                                    />
                                </td>
                                </tr>
                            }
                        />

                        <Controller
                            control={control}
                            name="payroll_period_id"
                            render={({ field, fieldState }) => 
                                <tr>
                                    <td><Label text="PERIOD" error={Boolean(fieldState.error)} /></td>
                                    <td>
                                        <Select
                                            ref={field.ref}
                                            className="grow"
                                            placeholder="Select Period"
                                            isLoading={loadingPeriod}
                                            options={dropdownPeriod ?? []}
                                            value={
                                                field.value
                                                ? dropdownPeriod.find(
                                                    (item) => item.value === field.value?.toString()
                                                )
                                                : null
                                            }
                                            onChange={(e) => field.onChange(e?.value)}
                                            error={fieldState.error?.message}
                                        />
                                    </td>
                                </tr>
                            }
                        />


                        <Controller
                            control={control}
                            name="payroll_type"
                            render={({ field, fieldState }) => 
                                <tr>
                                    <td><Label text="TYPE" error={Boolean(fieldState.error)} /></td>
                                    <td>
                                        <Select
                                            ref={field.ref}
                                            className="grow"
                                            placeholder="Select Type"
                                            options={TYPE_COMPONENT_OPTION}
                                            value={
                                                field.value
                                                ? TYPE_COMPONENT_OPTION.find(
                                                    (item) => item.value === field.value?.toString()
                                                )
                                                : null
                                            }
                                            onChange={(e) => field.onChange(e?.value)}
                                            error={fieldState.error?.message}
                                        />
                                    </td>
                                </tr>
                            }
                        />

                        <Controller
                            control={control}
                            name="coa_id"
                            render={({ field, fieldState }) => 
                                <tr>
                                    <td><Label text="ACCOUNT EXPENSES" error={Boolean(fieldState.error)} /></td>
                                    <td>
                                        <Select
                                            ref={field.ref}
                                            className="grow"
                                            placeholder="Select Account"
                                            isLoading={loadingCoa}
                                            options={dropdownCoa}
                                            value={
                                                field.value
                                                ? dropdownCoa.find(
                                                    (item) => item.value === field.value?.toString()
                                                )
                                                : null
                                            }
                                            onChange={(e) => field.onChange(e?.value)}
                                            error={fieldState.error?.message}
                                        />
                                    </td>
                                </tr>
                            }
                        />

                        <Controller
                            control={control}
                            name="description"
                            render={({ field, fieldState }) => 
                                <tr>
                                <td><Label text="DESCRIPTION" error={Boolean(fieldState.error)} /></td>
                                <td>
                                    <Input 
                                        {...field} 
                                        placeholder="Input Description"
                                        value={field.value ?? ""} 
                                        error={fieldState.error?.message} 
                                    />
                                </td>
                                </tr>
                            }
                        />
                    </tbody>
                </table>

            </Modal.Body>
  
            <Modal.Footer className="text-end">
              <Button type="submit" color="primary" loading={methods.formState.isSubmitting ? "true" : undefined}>Save</Button>
            </Modal.Footer>
          </form>
       
      </Modal>
    )
}


type ModalDeleteProps = {
    data: Pick<
        ComponentSalaryForm,
        | "payroll_component_id"
        | "payroll_component_name"
        | "payroll_component_code"
       
    >
    modalState: ReturnType<typeof useToggle>
    onSuccess?: () => void
  }
  
  export const ModalDelete = ({
    data,
    modalState,
    onSuccess
  }: ModalDeleteProps) => {
    const [loadingData, setLoadingData] = useState(false)
    const api = useCoreApi()
    
  
    const handleDeleteData = async () => {
      setLoadingData(true)
      await toast
        .promise(api.delete(`/payroll-component/delete/${data.payroll_component_id}`), {
          loading: "Loading...",
          success: (res) => res?.data?.message,
          error: (err) => err?.response?.data?.message
        })
        .then(() => {
          modalState.setActive(false)
          onSuccess?.()
        })
        .finally(() => {
          setLoadingData(false)
        })
    }
  
    return (
      <Modal
        isOpen={modalState.isActive}
        title="DELETE COMPONENT SALARY"
        size="xl"
        closeModal={modalState.toggle}>
        <Modal.Body>
          <Fragment>
            <small className="text-lg font-medium text-red-400">
              Are you sure want to delete this data?
            </small>
  
            <Input disabled label="COMPONENT CODE#" defaultValue={data.payroll_component_code} />
            <Input disabled label="COMPONENT NAME#" defaultValue={data.payroll_component_name} />

          </Fragment>
        </Modal.Body>
  
        <Modal.Footer>
          <Button
            type="button"
            color="error"
            disabled={loadingData}
            loading={loadingData ? "true" : undefined}
            onClick={handleDeleteData}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    )
  }
  


