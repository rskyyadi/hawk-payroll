// React
import { useContext, useEffect } from "react"

// Assets
import { Logo } from "./assets"

// Components
import { HomeLayout, Layout } from "./components"

// Contexts
import { AuthContext, AuthProvider, DomainProvider } from "./contexts"

// Pages
import Login from "./pages/Login"
import RecordTask from "./pages/RecordTask"
import RecordTaskEdit from "./pages/RecordTask/Edit"
import RecordTaskCreate from "./pages/RecordTask/Create"

// Third-Party Libraries
import { jwtDecode } from "jwt-decode"
import toast, { Toaster } from "react-hot-toast"
import {
  Outlet,
  RouterProvider,
  createBrowserRouter,
  useNavigate
} from "react-router-dom"

// Utils
import { getBasenamePath } from "./utils"
import RecordSpendMoney from "./pages/RecordSpendMoney"
import Finance from "./pages/Finance"
import Home from "./pages/Home"
import RoleAdmin from "./pages/RoleAdmin"
import Feature from "./pages/Feature"

export default function App(): JSX.Element {
  // Hooks
  const { basename } = getBasenamePath()

  // Vars
  const router = createBrowserRouter(
    [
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
                    element: <Home />
                  },
                  {
                    path: "/transaction",
                    children: [
                      {
                        path: "record-task",
                        children: [
                          {
                            path: "",
                            element: <RecordTask />,
                          },
                          {
                            path: "create",
                            element: <RecordTaskCreate />
                          },
                          {
                            path: "edit/:task_id",
                            element: <RecordTaskEdit />
                          },
                        ]
                      },
                      {
                        path: "record-spend-money",
                        element: <RecordSpendMoney/>
                      },
                    ]
                  },
                  {
                    path: "/register",
                    children: [
                      {
                        path: "finance",
                        element: <Finance/>
                      },
                    ]
                  },
                  {
                    path: "/administrator",
                    children: [
                      {
                        path:"role-admin",
                        element:<RoleAdmin/>
                      },
                      {
                        path:"features",
                        element:<Feature/>
                      },
                    ]
                  }
                ]
              },
              {
                path: "/login",
                element: <Login />
              }
            ]
          },
        ]
      }
    ],
    { basename }
  )

  return (
    <AuthProvider>
      <DomainProvider>
        <RouterProvider router={router} />
        <Toaster />
      </DomainProvider>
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

        if (companyName && decoded.subdomain !== companyName) {
          toast.error("You have no access for this company")
          resetData()
          navigate("/login")
        }
      } catch {
        console.error("jwt error")
      }
    }

    // eslint-disable-next-line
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
