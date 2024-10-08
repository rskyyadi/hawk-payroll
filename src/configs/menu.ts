export const menu: {
  group: string
  list: {
    label: string
    link: string
  }[]
}[] = [
  {
    group: "TRANSACTION",
    list: [
      {
        label: "Record Task",
        link: "/transaction/record-task"
      },
      {
        label: "Record Sale",
        link: "/transaction/record-sale"
      },
      {
        label: "Record Expense",
        link: "/transaction/record-expense"
      },
      {
        label: "Checkin - Checkout",
        link: "/transaction/checkin-checkout"
      }
    ]
  },
  {
    group: "REGISTER",
    list: [
      {
        label: "Sale",
        link: "/register/sale"
      },
      {
        label: "Finance",
        link: "/register/finance"
      },
      {
        label: "Product",
        link: "/register/product"
      },
      {
        label: "Staff",
        link: "/register/staff"
      },
      {
        label: "Customer",
        link: "/register/customer"
      },
      {
        label: "Vendor",
        link: "/register/vendor"
      }
    ]
  },
  {
    group: "ADMINISTRATOR",
    list: [
      {
        label: "Find Information",
        link: "/administrator/find-information"
      },
      {
        label: "Report",
        link: "/administrator/report"
      },
      {
        label: "Setup",
        link: "/administrator/setup"
      }
    ]
  }
]