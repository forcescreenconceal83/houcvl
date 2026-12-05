// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { useQuery } from "@tanstack/react-query"; import { api } from "../../../lib/api"; export const useGoalPortfolio=(goalId:string|null)=>useQuery({queryKey:["quant","goals",goalId,"portfolio"],queryFn:()=>api<any>(`/api/quant/goals/${goalId}/portfolio`),enabled:!!goalId});
