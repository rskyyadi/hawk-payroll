// React
import { Fragment, useContext, useEffect } from "react"

// Assets
import { Logo } from "./assets"

// Components
import { HomeLayout, Layout } from "./components"

// Contexts
import { AuthContext, AuthProvider } from "./contexts"

// Pages
import Login from "./pages/Login"
import RecordSale from "./pages/RecordSale"

// Third-Party Libraries
import toast, { Toaster } from "react-hot-toast"
import { Outlet, RouterProvider, createBrowserRouter, useNavigate } from "react-router-dom"
import { jwtDecode } from "jwt-decode"

// Utils
import { getBasenamePath } from "./utils"

export default function App(): JSX.Element {
  // Hooks
  const { basename } = getBasenamePath()

  // Vars
  const router = createBrowserRouter([
    {
      path: "/",
      element: <DomainChecker />,
      children: [
        {
          path: "/",
          element: <Layout />,
          children: [
            {
              path: "/",
              element: <HomeLayout />,
              children: [
                {
                  path: "/",
                  element: (
                    <Fragment>
                      <div>Testing</div>
                    </Fragment>
                  )
                }
              ]
            },
            {
              path: "/login",
              element: <Login />
            },
            {
              path: "/record-sale",
              element: <RecordSale />
            }
          ]
        }
      ]
    }
  ], { basename })

  return (
    <AuthProvider>
      <RouterProvider router={router} />
      <Toaster />
    </AuthProvider>
  )
}

function DomainChecker(): JSX.Element {
  // Hooks
  const navigate = useNavigate()
  const { basename } = getBasenamePath()
  const { token, resetData } = useContext(AuthContext)

  // Vars
  const { companyName } = getBasenamePath()

  useEffect(() => {
    if (token) {
      try {
        const decoded = jwtDecode<{ subdomain: string }>(token)

        if (decoded.subdomain !== companyName) {
          toast.error("You have no access for this company")
          resetData()
          navigate("/login")
        }
      } catch (_) {
        console.error("jwt error")
      }
    }
  }, [token])

  if (basename === "/") {
    return (
      <div className="bg-black min-h-svh flex flex-col justify-center items-center">
        <img src={Logo} alt="Logo" />
      </div>
    )
  }

  return <Outlet />
}