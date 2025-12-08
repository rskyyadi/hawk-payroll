import { JournalList } from "./JournalList"

export type JournalListCheck = JournalList & {
  checkerDebit?: number | null
  checkerCredit?: number | null
}

export type MapJournalList = {
  date: string
  data: {
    source_memo: string
    data: JournalListCheck[]
  }
}
