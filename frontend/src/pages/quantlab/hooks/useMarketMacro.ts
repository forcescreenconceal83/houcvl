// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { useQuery } from "@tanstack/react-query"; import { api } from "../../../lib/api"; export const useMarketMacro=()=>useQuery({queryKey:["quant","market","macro"],queryFn:()=>api<any>("/api/quant/market/macro")});
