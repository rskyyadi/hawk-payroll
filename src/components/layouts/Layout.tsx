// React
import { useContext, useEffect } from "react"

// Assets
import { Logo } from "@/assets"

// Contexts
import { AuthContext } from "@/contexts"

// Icons
import { TbQuestionMark } from "react-icons/tb"

// Third-Party Libraries
import { Link } from "react-router-dom"
import { Outlet, useNavigate } from "react-router"

// Utils
import { useHandleAuth } from "@/utils"

export function Layout(): JSX.Element {
  // Vars
  const list: {
    label: string
    value: string | string[]
  }[] = [
    {
      label: "LOCATION",
      value: "CLOTH UBUD"
    },
    {
      label: "PERSONELS",
      value: ["8 Personels", "5 Males", "3 Females"]
    },
    {
      label: "LEADER",
      value: "AYU RAMINI"
    },
    {
      label: "CASHIER",
      value: "KOMANG AGUS"
    },
    {
      label: "INVENTORY",
      value: "WAYAN SENTI"
    },
    {
      label: "HOUSE KEEPING",
      value: "WAYAN SENTI"
    },
    {
      label: "PERSON IN CHARGE",
      value: "CARINA YULIANTO"
    }
  ]

  // Hooks
  const handleAuth = useHandleAuth()
  const navigate = useNavigate()
  const { token } = useContext(AuthContext)

  useEffect(() => {
    if (!token) {
      navigate("/login")
    }
  }, [token])

  return (
    <div className="h-svh flex flex-col divide-y">
      <div className="bg-black flex justify-between h-[48px]">
        <section className="flex gap-3">
          <label htmlFor="my-drawer-2" aria-label="open sidebar" className="btn btn-square btn-ghost lg:hidden">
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
              className="mx-3 h-full"
            />
          </Link>
        </section>

        <button
          className="bg-white h-full aspect-square flex flex-col justify-center items-center"
          onClick={handleAuth.logout}
        >
          <TbQuestionMark size={28} />
        </button>
      </div>

      <div className="grow">
        <Outlet />
      </div>

      <div className="bg-black text-white text-sm">
        <section className="flex overflow-x-auto divide-x">
          <div className="p-3 !min-w-[300px] flex flex-col justify-between">
            <div>HAWK POS</div>
            <div>Copyright 2024 © All Rights Reserved</div>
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