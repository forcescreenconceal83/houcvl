// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../lib/api";

export const useFactorRotation = (windowDays: number = 60) =>
  useQuery({
    queryKey: ["quant", "factors", "rotation", windowDays],
    queryFn: () => api<any>(`/api/quant/factors/rotation?window=${windowDays}`),
  });
