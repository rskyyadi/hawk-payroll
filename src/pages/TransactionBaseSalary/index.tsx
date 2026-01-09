import { ActionButton, BaseTable, Button, Card, HeaderMenu, Input, Label, Loading, NumberInput, Select, TableNumber } from "@/components";
import { useComponentList } from "../ComponentSalary/utils/useComponentList";
import { useEffect, useState } from "react";
import { useEmployeeList } from "./utils/useEmployeeList";
import { useBaseSalaryList } from "./utils/useBaseSalaryList";
import { BaseSalaryForm, EmployeeBaseSalaryList, ItemBaseSalaryForm } from "./types/EmployeeTypes";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useCoreApi } from "@/utils";
import { PaginationData, PaginationState } from "@/components/navigations/PaginationData";

interface SelectedComponent{
    payroll_component_id:string
    payroll_component_name:string
    payroll_periode_name:string
    payroll_period_id:number
    payroll_type:number
}


export default function TransactionBaseSalary(){
    const api = useCoreApi()
    const [selectedComponent, setSelectedComponent] = useState<SelectedComponent | null>(null);
    const {isLoading:loadingComponent, dropdown:dropdownComponent} = useComponentList()
    const componentId = selectedComponent? Number(selectedComponent.payroll_component_id): 0;
    const { isLoading: loadingBaseSalary, data: dataBaseSalary, refetch:refetchBaseSalary } = useBaseSalaryList(componentId);

    const [pagination, setPagination] = useState<PaginationState>({
        page: 1,
        limit: 10,
        pages: 1,
        total: 0,
        size: 0,
        keyword: "",
    });
    const {isLoading:loadingEmployee, data:dataEmployee, pagination_data} = useEmployeeList(pagination);
    
    const methods = useForm<BaseSalaryForm>({
        defaultValues: {
            baseSalaries: [],
        },
    });
    const { handleSubmit, setValue } = methods;
    const { fields} = useFieldArray({
        control: methods.control,
        name:'baseSalaries'
    })


    useEffect(() => {
        if (!componentId) return;
      
        refetchBaseSalary();
        // eslint-disable-next-line
    }, [componentId]);

    useEffect(() => {
    if (!componentId || !dataEmployee || !dataBaseSalary) return;
    
        const merged = dataEmployee.map(emp => {
            const baseSalary = dataBaseSalary.find(
                bs => bs.employee_id === emp.employee_id
            );
        
            return {
                ...emp,
                amount: baseSalary?.amount ?? 0,
                payroll_base_salary_id: baseSalary?.payroll_base_salary_id,
                payroll_component_id: componentId,
                payroll_type: selectedComponent?.payroll_type,
                payroll_period_id: selectedComponent?.payroll_period_id,
            };
        });
        
        setValue("baseSalaries", merged);
        // eslint-disable-next-line
    }, [componentId, dataEmployee, dataBaseSalary]);

    const mapItemToPayload = (
        item: EmployeeBaseSalaryList
    ): ItemBaseSalaryForm => {
        const payload: ItemBaseSalaryForm = {
            employee_id: item.employee_id,
            job_position_id: item.job_position_id,
            department_id: item.department_id,
            amount: item.amount ?? 0,
            payroll_component_id: item.payroll_component_id!,
            payroll_type: Number(item.payroll_type),
            payroll_period_id: Number(item.payroll_period_id),
        };
        
        if (item.payroll_base_salary_id != null) {
            payload.payroll_base_salary_id = item.payroll_base_salary_id;
        }
        
        return payload;
    };
    

    const onSaveSingle = async (index: number) => {
        const item = methods.getValues(`baseSalaries.${index}`);
        
        if (!item) {
            toast.error("Data not found");
            return;
        }
        
        const payload = mapItemToPayload(item);
        
        try {
            await toast.promise(
            api.post("/payroll-base-salary/save", payload),
            {
                loading: "Saving data...",
                success: (res) =>
                res.data.message ?? "Data saved successfully",
                error: (err) =>
                err.response?.data?.detail?.message ??
                err.response?.data?.message ??
                "Failed to save data",
            }
            );
        
            //refetchBaseSalary();
        } catch (error) {
            if (error instanceof Error) {
            toast.error(error.message);
            } else {
            toast.error("An unexpected error occurred");
            }
        }
    };

    const onSubmit = async (value: BaseSalaryForm) => {
    
        const newData: ItemBaseSalaryForm[] = value.baseSalaries.map(item => mapItemToPayload(item));
    
        try {
        
            await toast.promise(api.post("/payroll-base-salary/save-batch", newData), {
                loading: "Saving data...",
                success: (res) => res.data.message ?? "Data saved successfully",
                error: (err) =>
                    err.response?.data?.detail?.message ??
                    err.response?.data?.message ??
                    "Failed to save data",
                });
        
            refetchBaseSalary();
            document.body.scrollTop = 0;
            document.documentElement.scrollTop = 0;
        }
           
        catch (error) {
            if (error instanceof Error) {
                toast.error(error.message);
            } else {
                toast.error("An unexpected error occurred");
            }
        }
    };

    //buatkan fungsi save satuan per list yang diklik actionya

    
    return(
        <section className="px-5 pt-2 flex flex-col">
            <HeaderMenu title="TRANSACTION | BASE SALARY"/>

            <Card>
                <Card.Body className="flex flex-row  justify-between sticky top-[28px] z-[2] bg-white">
                    <div className="flex items-center">
                        <div className="w-[300px]">
                            <Input
                                placeholder="Search employee..."
                                value={pagination.keyword}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    setPagination(prev => ({
                                        ...prev,
                                        keyword: value,
                                        page: 1,
                                    }));
                                }}
                            />
                        </div>
                    </div>
                    <div className="flex w-[400px] gap-2">
                        <Label text="COMPONENT"/>       
                        <Select
                            className=""
                            placeholder="Select Component"
                            isLoading={loadingComponent}
                            options={dropdownComponent}
                            value={
                                selectedComponent
                                ? dropdownComponent.find(
                                    (item) => item.value === selectedComponent.payroll_component_id.toString()
                                )
                                : null
                            }
                            onChange={(e) => {
                                if (!e) {
                                    setSelectedComponent(null);
                                    return;
                                }
                            
                                const selected = dropdownComponent.find(
                                    item => item.value === e.value
                                );
                            
                                if (!selected) return;
                            
                                setSelectedComponent({
                                    payroll_component_id: String(selected.payroll_component_id),
                                    payroll_component_name: selected.payroll_component_name,
                                    payroll_periode_name: selected.payroll_periode_name,
                                    payroll_period_id:selected.payroll_period_id,
                                    payroll_type:selected.payroll_type
                                });
                            }}
                        />
                    </div>
                                 
                </Card.Body>
            </Card>


            <Card className="mb-4">
                <Card.Body>
                    <BaseTable>
                        <thead className="!bg-black !text-white">
                            <tr>
                                <th className="w-[100px] text-center">NO</th>
                                <th>CODE</th>
                                <th>EMPLOYEE</th>
                                <th>DEPARTMENT</th>
                                <th>POSITION</th>
                                <th>COMPONENT</th>
                                <th>PERIOD</th>
                                <th>AMOUNT</th>
                                <th className="w-[150px]">ACTION</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loadingEmployee ? ( 
                                <tr>
                                    <td colSpan={9} className="text-center">
                                        <Loading loading={loadingEmployee && loadingBaseSalary} />
                                    </td>
                                </tr>
                            ) : fields.length === 0 ? (
                                <tr>
                                    <td colSpan={9} className="text-center">
                                        No Data Available, please select the component 
                                    </td>
                                </tr>
                            ) : (
                                fields.map((arrField, key) => {
                                    return (
                                            <tr key={arrField.id}>
                                                 <td>
                                                    {TableNumber({
                                                        pageCurrent: pagination_data?.page ?? 0,
                                                        dataLength: pagination_data?.size ?? 0,
                                                        index: key,
                                                        limit: pagination_data?.limit ?? 10,
                                                        totalData: pagination_data?.total ?? 0
                                                    })}
                                                </td>
                                                <td className="text-center">{arrField.employee_code}</td>
                                                <td>{arrField.employee_name}</td>
                                                <td>{arrField.department_name}</td>
                                                <td>{arrField.job_position_name}</td>
                                                <td>{selectedComponent?.payroll_component_name}</td>
                                                <td>{selectedComponent?.payroll_periode_name}</td>
                                                <td>
                                                    <Controller
                                                        control={methods.control}
                                                        name={`baseSalaries.${key}.amount`}
                                                        render={({ field }) => (
                                                            <NumberInput
                                                                textRight
                                                                value={field.value}
                                                                onValueChange={(value) => {
                                                                    if (value?.floatValue == null || isNaN(value.floatValue)) {
                                                                        field.onChange(0)
                                                                    } else {
                                                                        field.onChange(value.floatValue)
                                                                    }
                                                                }}
                                                            />
                                                        )}
                                                    />
                                                </td>
                                                <td className="text-center flex justify-center">
                                                    <ActionButton.Save
                                                        permission="ALL"
                                                        disabled={loadingBaseSalary}
                                                        onClick={() => {
                                                            onSaveSingle(key)
                                                        }}
                                                    />
                                                </td>
                                            </tr>
                                        )
                                    })
                                )    
                        }
                        </tbody>
                    </BaseTable>
                    <div className="flex justify-end mt-[30px] mb-[30px]">
                        <Button color="primary" 
                            className="min-w-[100px]"
                            type="button"
                            permission="ALL"
                            onClick={handleSubmit(onSubmit)}
                        >
                            SAVE
                        </Button>
                    </div>
                    <div className="mt-3">
                        <PaginationData
                           data={{ pagination_data }}
                           pagination={pagination}
                           setPagination={setPagination}
                        />
                    </div>
                </Card.Body>
            </Card>


        </section>

    )
}