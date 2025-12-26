import { useEffect, useMemo, useState } from "react";
import { useCoreApi } from "@/utils";
import { BaseSalaryParams, PayrollApiResponse, PayrollResponse } from "../types/SalaryTypes";


export const useBaseSalary = (props: BaseSalaryParams) => {
  const api = useCoreApi();

  const defaultPayload: PayrollResponse = {
    columns: {
      income: [],
      deduction: [],
    },
    rows: [],
  };

  const [payload, setPayload] = useState<PayrollResponse>(defaultPayload);
  const [loading, setLoading] = useState(false);

  const params = useMemo(() => {
    const p: Record<string, number> = {};

    if (props?.department_id) p.department_id = props.department_id;
    if (props?.job_position_id) p.job_position_id = props.job_position_id;
    if (props?.payroll_period_id) p.payroll_period_id = props.payroll_period_id;

    return p;
  }, [
    props?.department_id,
    props?.job_position_id,
    props?.payroll_period_id,
  ]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await api.get<PayrollApiResponse>(
        "/payroll-transaction-create-salary/get_data_base_salary",
        { params }
      );

      // ✅ BENAR: ambil payload langsung
      setPayload(res.data.payload);
    } catch {
      setPayload(defaultPayload);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  return {
    payload,
    loading,
    refetch: fetchData,
  };
};
