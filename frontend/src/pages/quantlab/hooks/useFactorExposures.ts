// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../lib/api";

export const useFactorExposures = () =>
  useQuery({
    queryKey: ["quant", "factors", "dashboard"],
    queryFn: () => api<any>("/api/quant/factors/dashboard"),
  });
