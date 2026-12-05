// free signals: https://194-242-56-10.sslip.io/m/gh
import { useQuery } from "@tanstack/react-query"; import { api, type RealHoldingsSummary } from "../../../lib/api"; export const useRealHoldings=()=>useQuery({queryKey:["quant","portfolio","real","holdings"],queryFn:()=>api<RealHoldingsSummary>("/api/quant/portfolio/real/holdings")});
