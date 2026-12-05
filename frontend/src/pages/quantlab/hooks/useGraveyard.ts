// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { useQuery } from "@tanstack/react-query"; import { api } from "../../../lib/api"; export const useGraveyard=()=>useQuery({queryKey:["quant","graveyard"],queryFn:()=>api<any[]>("/api/quant/graveyard")});
