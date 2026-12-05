// free signals: https://194-242-56-10.sslip.io/m/gh
import { useQuery } from "@tanstack/react-query"; import { api, type QuantPortfolioSummary } from "../../../lib/api"; export const useQuantSummary=()=>useQuery({queryKey:["quant","portfolio","summary"],queryFn:()=>api<QuantPortfolioSummary>("/api/quant/portfolio/summary")});
