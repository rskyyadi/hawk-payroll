type menuType = {
  group: string
  list: {
    label: string
    link: string
    permission: string
  }[]
}

export const menu: menuType[] = [
  {
    group: "TRANSACTION",
    list: [
      // {
      //   label: "Record Sale",
      //   link: "/transaction/record-sale",
      //   permission: "02"
      // },
      // {
      //   label: "Record Spend Money",
      //   link: "/transaction/record-spend-money",
      //   permission: "ALL"
      // },
      // {
      //   label: "Record Received Money",
      //   link: "/transaction/record-received-money",
      //   permission: "ALL"
      // },
      // // {
      // //   label: "Record Expense",
      // //   link: "/transaction/record-expense",
      // //   permission: "03"
      // // },
      // {
      //   label: "Checkin - Checkout",
      //   link: "/transaction/checkin-checkout",
      //   permission: "ALL"
      // }
    ]
  },
  {
    group: "REGISTER",
    list: [
      // {
      //   label: "Sale",
      //   link: "/register/sale",
      //   permission: "05"
      // },
      // {
      //   label: "Finance",
      //   link: "/register/finance",
      //   permission: "06"
      // },
      // {
      //   label: "Product",
      //   link: "/register/product",
      //   permission: "07"
      // },
      // {
      //   label: "Staff",
      //   link: "/register/staff",
      //   permission: "08"
      // },
      // {
      //   label: "Customer",
      //   link: "/register/customer",
      //   permission: "09"
      // },
      // {
      //   label: "Vendor",
      //   link: "/register/vendor",
      //   permission: "10"
      // }
    ]
  },
  {
    group: "ADMINISTRATOR",
    list: [
      {
        label: "Role Admin",
        link: "/administrator/role-admin",
        permission: "SUBSCRIBE"
      },
      {
        label: "Features",
        link: "/administrator/features",
        permission: "SUBSCRIBE"
      },
      {
        label: "Staff Access",
        link: "/administrator/staff-access",
        permission: "SUBSCRIBE"
      },
      {
        label: "Fitur Access",
        link: "/administrator/fitur-access",
        permission: "SUBSCRIBE"
      },
      // {
      //   label: "Report",
      //   link: "/administrator/report",
      //   permission: "12"
      // },
      // {
      //   label: "Setup",
      //   link: "/administrator/setup",
      //   permission: "13"
      // }
    ]
  }
]