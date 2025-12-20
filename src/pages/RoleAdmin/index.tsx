import { Fragment, useEffect, useState } from "react";
import {
BaseTable,
Button,
Card,
Input, Modal,
ActionButton,
Loading,
HeaderMenu,
Label
} from "@/components";
import * as yup from "yup"
import { TbChevronRight } from "react-icons/tb";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useRoleAdminList } from "./utils/useRoleAdminList";
import { useToggle, useCoreApi } from "@/utils";
import { RoleAdminForm, RoleAdminList } from "./types/roleAdmin";

export default function RoleAdmin() {
    const { data, isLoading, refetch } = useRoleAdminList();
    const [editData, setEditData] = useState<RoleAdminList | null>(null);
    const { isActive, toggle:toggleIsactive } = useToggle(false);
    const modalDelete = useToggle(false);
    const [selectedItem, setSelectedItem] = useState<RoleAdminForm>({
        payroll_role_id:0,
        payroll_role_name:"",
        description:"",
    });
    let number = 1;

    return (
        <section className="px-5 pt-2 flex flex-col">
            <HeaderMenu title="ADMINISTRATOR | ROLE ADMIN"/>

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
                                <th className="w-[100px]">NO</th>
                                <th>ROLE NAME</th>
                                <th>DESCRIPTION</th>
                                <th className="w-[150px]">ACTION</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? ( 
                                <tr>
                                    <td colSpan={4} className="text-center">
                                        <Loading loading={isLoading} />
                                    </td>
                                </tr>
                            ) : data.payload.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="text-center">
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
                                                <td>{item.payroll_role_name}</td>
                                                <td>{item.description}</td>
                                                <td className="text-center flex justify-center">
                                                    <ActionButton.Update permission="" onClick={()=>{
                                                        setEditData({
                                                            payroll_role_id:item.payroll_role_id,
                                                            payroll_role_name: item.payroll_role_name,
                                                            description: item.description,
                                                           
                                                        });
                                                        toggleIsactive()
                                                    }} />
                                                    
                                                    <ActionButton.Delete permission=""  onClick={()=>{
                                                        setSelectedItem({
                                                            payroll_role_id:item.payroll_role_id,
                                                            payroll_role_name: item.payroll_role_name,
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
    initialData?: RoleAdminForm;
}



function CreateModal({
    toggle,
    refetch,
    mode,
    initialData,
}: CreateModalProps) {
    const api = useCoreApi();

    const defaultValues: RoleAdminForm = {
        payroll_role_name: initialData?.payroll_role_name ?? "",
        description:initialData?.description ?? "",
    };
    const validationSchema = yup.object().shape({
        payroll_role_name: yup.string().label("Role name").required(),
        description: yup.string().label("Role description").required(),
    })

    const methods = useForm<RoleAdminForm>({
        defaultValues,
        resolver: yupResolver(validationSchema),
    });
    const {control, reset} = methods

    const onSubmit = (value: RoleAdminForm) => {
        return new Promise<void>((resolve) => {
          toast.promise(
            api.post("/payroll-role/save", value),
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
                payroll_role_name: "",
            });
        }
    
        if (mode === "edit" && initialData) {
            reset(initialData);
        }
    }, [mode, initialData, reset]);
    
    return(
        <Modal isOpen title={mode === "edit" ? "EDIT ROLE ADMIN" : "CREATE ROLE ADMIN"} size="md" closeModal={toggle}>
        
          <form onSubmit={methods.handleSubmit(onSubmit)}>
            <Modal.Body>

                <table className="table">
                    <tbody>
                        <Controller
                            control={control}
                            name="payroll_role_name"
                            render={({ field, fieldState }) => 
                                <tr>
                                <td><Label text="ROLE NAME" error={Boolean(fieldState.error)} /></td>
                                <td>
                                    <Input 
                                        {...field} 
                                        placeholder="Input Name"
                                        value={field.value ?? ""} 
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
      RoleAdminForm,
        | "payroll_role_id"
        | "payroll_role_name"
       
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
        .promise(api.delete(`/payroll-role/delete/${data.payroll_role_id}`), {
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
        title="DELETE ROLE ADMIN"
        size="xl"
        closeModal={modalState.toggle}>
        <Modal.Body>
          <Fragment>
            <small className="text-lg font-medium text-red-400">
              Are you sure want to delete this data?
            </small>
  
            <Input disabled label="ROLE NAME#" defaultValue={data.payroll_role_name} />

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
  


