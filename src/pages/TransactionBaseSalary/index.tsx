import { BaseTable, Button, Card, HeaderMenu, Input, Label, Loading, Select } from "@/components";
import { useComponentList } from "../ComponentSalary/utils/useComponentList";
import { useState } from "react";
import { useEmployeeList } from "./utils/useEmployeeList";

interface SelectedComponent{
    payroll_component_id:string
    payroll_component_name:string
    payroll_periode_name:string
}

export default function TransactionBaseSalary(){
    const [selectedComponent, setSelectedComponent] = useState<SelectedComponent | null>(null);
    const {isLoading:loadingComponent, dropdown:dropdownComponent} = useComponentList()
    const {isLoading:loadingEmployee, data:dataEmployee} = useEmployeeList()

    let number = 1

    return(
        <section className="px-5 pt-2 flex flex-col">
            <HeaderMenu title="TRANSACTION | BASE SALARY"/>

            <Card>
                <Card.Body className="flex flex-col items-end sticky top-[28px] z-[2] bg-white">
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
                                    payroll_component_id: selected.value,
                                    payroll_component_name: selected.payroll_component_name,
                                    payroll_periode_name: selected.payroll_periode_name,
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
                                    <td colSpan={8} className="text-center">
                                        <Loading loading={loadingEmployee} />
                                    </td>
                                </tr>
                            ) : dataEmployee.length === 0 ? (
                                <tr>
                                    <td colSpan={8} className="text-center">
                                        No Data Available
                                    </td>
                                </tr>
                            ) : (
                                    dataEmployee.map((item,index) => {
                                        return(
                                            <tr key={index}>
                                                <td className="text-center">
                                                {number++} 
                                                </td>
                                                <td className="text-center">{item.employee_code}</td>
                                                <td>{item.employee_name}</td>
                                                <td>{item.department_name}</td>
                                                <td>{item.job_position_name}</td>
                                                <td>{selectedComponent?.payroll_component_name}</td>
                                                <td>{selectedComponent?.payroll_periode_name}</td>
                                                <td>
                                                    <Input
                                                        placeholder=""
                                                        value={item.amount ?? ""} 
                                                    />
                                                </td>
                                                <td className="text-center flex justify-center">
                                                    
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
                                // onClick={handleSubmit(onSubmit, onError)}
                            >
                                SAVE
                            </Button>
                        </div>
                </Card.Body>
            </Card>


        </section>

    )
}