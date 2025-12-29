// React
import { PropsWithChildren } from "react"
import { BaseTable } from "../displays"

export function JournalTable(params: PropsWithChildren<{}>): JSX.Element {
  return (
    <div >
      {params.children}
    </div>
  )
}

function Amount(params: PropsWithChildren<{}>): JSX.Element {
  return (
    <table className="table table-bordered">
      {params.children}
    </table>
  )
}

function Content(params: PropsWithChildren<{}>): JSX.Element {
  return (
    <section className="grow">
      <BaseTable>
        {params.children}
      </BaseTable>
    </section>
  )
}

JournalTable.Amount = Amount
JournalTable.Content = Content