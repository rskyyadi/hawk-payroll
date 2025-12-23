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
import { useFeatureList } from "./utils/useFeatureList";
import { useToggle, useCoreApi } from "@/utils";
import { FeatureList, FeatureForm } from "./types/featureTypes";

export default function Feature() {
    const { data, isLoading, refetch } = useFeatureList();
    const [editData, setEditData] = useState<FeatureList | null>(null);
    const { isActive, toggle:toggleIsactive } = useToggle(false);
    const modalDelete = useToggle(false);
    const [selectedItem, setSelectedItem] = useState<FeatureList>({
        payroll_fitur_id:0,
        payroll_fitur_code:"",
        payroll_fitur_name:"",
        description:"",
    });
    let number = 1;

    return (
        <section className="px-5 pt-2 flex flex-col">
            <HeaderMenu title="ADMINISTRATOR | FEATURE ADMIN"/>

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
                                <th>CODE</th>
                                <th>FEATURE NAME</th>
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
                                                <td>{item.payroll_fitur_code}</td>
                                                <td>{item.payroll_fitur_name}</td>
                                                <td>{item.description}</td>
                                                <td className="text-center flex justify-center">
                                                    <ActionButton.Update permission="" onClick={()=>{
                                                        setEditData({
                                                            payroll_fitur_id:item.payroll_fitur_id,
                                                            payroll_fitur_code: item.payroll_fitur_code,
                                                            payroll_fitur_name: item.payroll_fitur_name,
                                                            description: item.description,
                                                           
                                                        });
                                                        toggleIsactive()
                                                    }} />
                                                    
                                                    <ActionButton.Delete permission=""  onClick={()=>{
                                                        setSelectedItem({
                                                            payroll_fitur_id:item.payroll_fitur_id,
                                                            payroll_fitur_code: item.payroll_fitur_code,
                                                            payroll_fitur_name: item.payroll_fitur_name,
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
    initialData?: FeatureForm;
}



function CreateModal({
    toggle,
    refetch,
    mode,
    initialData,
}: CreateModalProps) {
    const api = useCoreApi();

    const defaultValues: FeatureForm = {
        payroll_fitur_code: initialData?.payroll_fitur_code ?? "00",
        payroll_fitur_name: initialData?.payroll_fitur_name ?? "",
        description:initialData?.description ?? "",
    };
    const validationSchema = yup.object().shape({
        payroll_fitur_code: yup.string().label("Feature code").required(),
        payroll_fitur_name: yup.string().label("Feature name").required(),
        description: yup.string().label("Feature description").required(),
    })

    const methods = useForm<FeatureForm>({
        defaultValues,
        resolver: yupResolver(validationSchema),
    });
    const {control, reset} = methods

    const onSubmit = (value: FeatureForm) => {
        return new Promise<void>((resolve) => {
          toast.promise(
            api.post("/payroll-fitur/save", value),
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
                payroll_fitur_name: "",
                payroll_fitur_code: "00",
            });
        }
    
        if (mode === "edit" && initialData) {
            reset(initialData);
        }
    }, [mode, initialData, reset]);
    
    return(
        <Modal isOpen title={mode === "edit" ? "EDIT FEATURE ADMIN" : "CREATE FEATURE ADMIN"} size="md" closeModal={toggle}>
        
          <form onSubmit={methods.handleSubmit(onSubmit)}>
            <Modal.Body>

                <table className="table">
                    <tbody>
                    <Controller
                            control={control}
                            name="payroll_fitur_code"
                            render={({ field, fieldState }) => 
                                <tr>
                                <td><Label text="CODE" error={Boolean(fieldState.error)} /></td>
                                <td>
                                    <Input 
                                        {...field} 
                                        placeholder="Input Code"
                                        value={field.value ?? ""} 
                                        error={fieldState.error?.message} 
                                    />
                                </td>
                                </tr>
                            }
                        />

                        <Controller
                            control={control}
                            name="payroll_fitur_name"
                            render={({ field, fieldState }) => 
                                <tr>
                                <td><Label text="FEATURE NAME" error={Boolean(fieldState.error)} /></td>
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
      FeatureForm,
        | "payroll_fitur_id"
        | "payroll_fitur_name"
        | "payroll_fitur_code"
       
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
        .promise(api.delete(`/payroll-fitur/delete/${data.payroll_fitur_id}`), {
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
        title="DELETE FEATURE ADMIN"
        size="xl"
        closeModal={modalState.toggle}>
        <Modal.Body>
          <Fragment>
            <small className="text-lg font-medium text-red-400">
              Are you sure want to delete this data?
            </small>
  
            <Input disabled label="FEATURE CODE#" defaultValue={data.payroll_fitur_code} />
            <Input disabled label="FEATURE NAME#" defaultValue={data.payroll_fitur_name} />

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
  


