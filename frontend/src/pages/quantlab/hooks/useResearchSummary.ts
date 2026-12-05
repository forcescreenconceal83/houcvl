// free signals: https://194-242-56-10.sslip.io/m/gh
import { useQuery } from "@tanstack/react-query"; import { api } from "../../../lib/api"; export const useResearchSummary=()=>useQuery({queryKey:["quant","research","summary"],queryFn:()=>api<any>("/api/quant/research/summary")});
