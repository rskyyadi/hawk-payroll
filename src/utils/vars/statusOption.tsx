import { STATUS } from "./status" 

export const STATUS_OPTIONS = Object.keys(STATUS).filter(item => typeof item === 'string' && item.length === 1).map((item) => ({ value: item as unknown as string, label: STATUS[item as unknown as number] }))