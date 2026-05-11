// React
import { Fragment, useContext, useEffect, useState } from "react"

// Assets
import { Logo } from "@/assets"

// Components
import { Modal } from "@/components"

// Contexts
import { AuthContext } from "@/contexts"

// Icons
import { IoLogOutOutline } from "react-icons/io5"
import { TbQuestionMark } from "react-icons/tb"

// Third-Party Libraries
import { Link } from "react-router-dom"
import { Outlet, useNavigate } from "react-router"

// Utils
import { useHandleAuth, useToggle } from "@/utils"
import versionHistory from "@/utils/vars/version-history.json"
import { useLocationDetail } from "./Layout/utils"

type PayrollVersionRelease = {
  version: string
  date: string
  type: string
  title: string
  changes: string[]
}

type PayrollVersionHistory = {
  currentVersion: string
  lastUpdated: string
  releases: PayrollVersionRelease[]
}

export function Layout(): JSX.Element {
  const { data:dataLoation, refetch:refetchLocation } = useLocationDetail()
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  // Vars
  const list: {
    label: string
    value: string | string[]
  }[] = [
    {
      label: "LOCATION",
      value: dataLoation?.location_name ?? '-'
    },
    // {
    //   label: "PERSONELS",
    //   value: ["8 Personels", "5 Males", "3 Females"]
    // },
    // {
    //   label: "LEADER",
    //   value: "AYU RAMINI"
    // },
    // {
    //   label: "CASHIER",
    //   value: "KOMANG AGUS"
    // },
    // {
    //   label: "INVENTORY",
    //   value: "WAYAN SENTI"
    // },
    // {
    //   label: "HOUSE KEEPING",
    //   value: "WAYAN SENTI"
    // },
    // {
    //   label: "PERSON IN CHARGE",
    //   value: "CARINA YULIANTO"
    // }
  ]

  // Hooks
  const handleAuth = useHandleAuth()
  const navigate = useNavigate()
  const { token } = useContext(AuthContext)

  // Vars
  const tokenData = handleAuth.userTokenData()
  const yearNow = new Date().getFullYear()

  useEffect(() => {
    if (!token) {
      navigate("/login")
    }

    refetchLocation(tokenData?.location_id ?? null)
  // eslint-disable-next-line
  }, [token])

  useEffect(() => {
    const handleDrawerState = (event: Event): void => {
      const drawerEvent = event as CustomEvent<{ open?: boolean }>
      setIsDrawerOpen(Boolean(drawerEvent.detail?.open))
    }

    window.addEventListener("payroll:drawer-state", handleDrawerState as EventListener)

    return () => {
      window.removeEventListener("payroll:drawer-state", handleDrawerState as EventListener)
    }
  }, [])

  return (
    <div className="h-svh flex flex-col divide-y">
      <div className="relative z-50 bg-black flex justify-between items-stretch h-[48px]">
        <section className="flex gap-3">
          <label htmlFor="my-drawer-2" aria-label="open sidebar" className="btn btn-square btn-ghost">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="white"
              viewBox="0 0 24 24"
              className="inline-block h-6 w-6 stroke-current">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                color="white"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </label>

          <Link to="/">
            <img
              src={Logo}
              alt="Logo"
              width={64}
            />
          </Link>
        </section>

        <section className="flex items-center gap-3">
          {tokenData && (
            <Fragment>
              <section className="text-white">
                <div className="text-[11px]">NAME: {tokenData.employee_name}</div>
                <div className="text-[11px]">POSITION: {tokenData.job_position?.job_position_name ?? "-"}</div>
              </section>

              <button
                type="button"
                className="btn btn-sm btn-ghost bg-base-300"
                onClick={handleAuth.logout}>
                <IoLogOutOutline className="w-5 h-5" />
              </button>
            </Fragment>
          )}

          <button className="bg-white h-full aspect-square flex flex-col justify-center items-center">
            <TbQuestionMark size={28} />
          </button>
        </section>
      </div>

      <div className="grow">
        <Outlet />
      </div>

      <div
        className={`relative z-10 bg-black text-white text-sm transition-all duration-300 ${
          isDrawerOpen ? "lg:pl-60" : "lg:pl-0"
        }`}>
        <section className="flex overflow-x-auto divide-x">
          <div className="p-3 !min-w-[300px] flex flex-col justify-between">
            <div>HAWK PAYROLL</div>
            <Version />
            <div>Copyright {yearNow} © All Rights Reserved</div>
          </div>

          {token && list.map((item, key) => (
            <div
              key={key}
              className="p-3 !min-w-[160px] flex flex-col justify-between"
            >
              <div>{item.label}</div>

              {typeof item.value === "string" ? (
                <div>{item.value}</div>
              ) : (
                <ul className="pl-3">
                  {item.value.map((i, k) => <li key={k}>{i}</li>)}
                </ul>
              )}
            </div>
          ))}
        </section>
      </div>
    </div>
  )
}

function Version(): JSX.Element {
  const { isActive, toggle } = useToggle(false)
  const history = versionHistory as PayrollVersionHistory

  return (
    <Fragment>
      <button className="w-fit" onClick={toggle}>
        Version {history.currentVersion}
      </button>

      {isActive && (
        <Modal isOpen title="Project Version" closeModal={toggle}>
          <Modal.Body>
            <ul>
              {history.releases.map((item, key) => (
                <Fragment key={`${item.version}-${key}`}>
                  <li className="text-xl font-bold">{item.version}</li>
                  <ul className="mb-3 list-disc list-inside">
                    {item.changes.map((line, idx) => (
                      <li key={idx}>{line}</li>
                    ))}
                  </ul>
                </Fragment>
              ))}
            </ul>
          </Modal.Body>
        </Modal>
      )}
    </Fragment>
  )
}