export enum ApprovalEnum {
  PENDING = 1,
  REJECTED =  3,
  APPROVED = 4
}

export const APPROVAL_DROPDOWN_DATA = [
  { value: String(ApprovalEnum.PENDING), label: "PENDING" },
  { value: String(ApprovalEnum.REJECTED), label: "REJECTED" },
  { value: String(ApprovalEnum.APPROVED), label: "APPROVED" }
]