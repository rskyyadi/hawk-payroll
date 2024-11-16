// React
import { SetStateAction, useEffect, useState } from "react"

// Third-Party Libraries
import moment from "moment"

// Types
import type { SuccessFetch } from "@/types"

// Utils
import { useApi } from "@/utils"

export function useCodeInvoice(location_id: number): {
	code: string
	refetch: () => void
	setCode: (value: SetStateAction<string>) => void
} {
	// Hooks
	const api = useApi()
	const [code, setCode] = useState<string>("")

	useEffect(() => {
		refetch()

		return () => setCode("")
		// eslint-disable-next-line
	}, [])

	// Functions
	const refetch = () => {
		api.post(
			'/invoice/generate-code-shop',
			{
				location_id,
				trx_date: moment().format('YYYY-MM-DD')
			}
		).then((res: SuccessFetch<{ payload: {
			next_code: string
		} }>) => {
			setCode(res.data.payload.next_code)
		}).catch(() => {
			setCode("")
		})
	}

	return { code, refetch, setCode }
}