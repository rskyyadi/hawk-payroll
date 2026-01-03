import { CompanyType } from "@/types"
import { create } from "zustand"


type CompanyState = {
  company: CompanyType | null
  setCompany: (company: CompanyType) => void
  clearCompany: () => void
}

export const useCompanyStore = create<CompanyState>((set) => ({
  company: null,
  setCompany: (company) => set({ company }),
  clearCompany: () => set({ company: null }),
}))
