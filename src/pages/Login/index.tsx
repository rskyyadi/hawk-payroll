// React
import { useContext, useEffect } from "react"

// Assets
import { Logo } from "@/assets"

// Components
import { Button, Input, RightLayout } from "@/components"
import { CardTaskActivities } from "../RecordTask/components"

// Contexts
import { AuthContext, DomainContext } from "@/contexts"

// Form
import { Controller, useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"

// Third-Party Libraries
import toast from "react-hot-toast"
import { jwtDecode } from "jwt-decode"
import { useNavigate } from "react-router"

// Utils
import { getBasenamePath, useApi, useHandleAuth } from "@/utils"
import { useTaskListSubdomain } from "../RecordTask/hooks"
import { type FormType, validationSchema } from "./utils"
import { generatePath } from "../RecordTask/functions"

export default function Login(): JSX.Element {
  // Vars
  const { companyName } = getBasenamePath()

  // Hooks
  const domain = useContext(DomainContext)
  const api = useApi()
  const tasks = useTaskListSubdomain()
  const handleAuth = useHandleAuth()
  const navigate = useNavigate()
  const { token } = useContext(AuthContext)

  // Form
  const defaultValues: FormType = {
    password: "",
    username: ""
  }
  const onSubmit = (value: FormType) => {
    return new Promise<void>((resolve) => {
      // Functions
      const locationValidator = (
        location_id: number | null,
        is_subscribed: boolean
      ) => {
        return Boolean(location_id || is_subscribed)
      }

      toast.promise(
        api.postForm("/auth/login", value),
        {
          loading: "Loading...",
          success: (res) => {
            const token: string = res.data.access_token
            const decode: {
              subdomain: string
              location_id: number | null
              is_subscribed: boolean
            } = jwtDecode(token)

            if (decode.subdomain !== companyName) {
              throw toast.error("Subdomain does not match")
            }
            
            if (!locationValidator(decode.location_id, decode.is_subscribed)) {
              throw toast.error("No location selected")
            }

            return res?.data?.message
          },
          error: (err) => err?.response?.data?.message
        }
      ).then((res) => {
        const token: string = res.data.access_token
        const decode: {
          subdomain: string
          location_id: number | null
          is_subscribed: boolean
        } = jwtDecode(token)

        if (decode.subdomain !== companyName || !locationValidator(decode.location_id, decode.is_subscribed)) {
          return Promise.reject()
        }

        handleAuth.login(res)
      }).catch(() => { }).finally(resolve)
    })
  }
  const { control, handleSubmit } = useForm<FormType>({
    defaultValues,
    resolver: yupResolver(validationSchema)
  })

  useEffect(() => {
    if (token) {
      navigate("/", { replace: true })
    }

    // eslint-disable-next-line
  }, [token])

  return (
    <div className="drawer drawer-end lg:drawer-open h-full divide-x">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

      <div className="drawer-content bg-[#4d4d4d] overflow-auto flex flex-col">
        <section className="min-h-full flex flex-col items-center gap-5 pt-8">
          <section className="text-center font-bold">
            <div className="text-5xl text-primary">HAWK POS</div>
            <div className="text-lg text-white">INTEGRATED RETAIL MANAGEMENT</div>
          </section>

          <img
            src={domain?.logo ? generatePath(domain.logo) : Logo}
            alt="Logo"
            width={200}
          />

          <div className="w-full text-center uppercase font-bold text-white">{domain?.company_name}</div>

          <form
            className="max-w-[300px] w-full flex flex-col gap-3"
            onSubmit={handleSubmit(onSubmit)}
          >
            <Controller
              name="username"
              control={control}
              render={({ field, fieldState }) => (
                <Input
                  {...field}
                  inputClass="input-sm"
                  labelclass="text-white"
                  label="USERNAME"
                  error={fieldState.error?.message}
                />
              )}
            />

            <Controller
              name="password"
              control={control}
              render={({ field, fieldState }) => (
                <Input
                  {...field}
                  type="password"
                  inputClass="input-sm"
                  labelclass="text-white"
                  label="PASSWORD"
                  error={fieldState.error?.message}
                />
              )}
            />

            <button
              type="submit"
              className="btn btn-primary btn-sm"
            >
              LOGIN
            </button>
          </form>
        </section>
      </div>

      <div className="drawer-side !h-full">
        <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>

        <RightLayout>
          <div className="font-bold text-center text-white">TASK ACTIVITIES</div>
          <div className="bg-base-100 min-h-[68vh] max-h-[68vh] overflow-y-scroll ">
            {tasks?.data?.map((item) => (
              <CardTaskActivities data={item} />
            ))}

            {tasks?.paging?.page < tasks?.paging?.pages && (
              <Button loading={tasks.isLoading ? "true" : undefined} color="primary" className="w-full mt-2" onClick={tasks.fetchNextPage} >
                Load More
              </Button>
            )}
          </div>
        </RightLayout>
      </div>
    </div>
  )
}