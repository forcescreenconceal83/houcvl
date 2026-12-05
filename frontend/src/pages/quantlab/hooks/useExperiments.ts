// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { useQuery } from "@tanstack/react-query"; import { api } from "../../../lib/api"; export const useExperiments=()=>useQuery({queryKey:["quant","experiments"],queryFn:()=>api<any[]>("/api/quant/experiments")});
