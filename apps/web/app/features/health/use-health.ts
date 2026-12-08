import { api } from "@/app/lib/api";
import { useQuery } from "@tanstack/react-query";

type HealthResponse = {
  status: "ok";
  uptime: number;
  timestamp: string;
};

export function useHealth() {
  return useQuery({
    queryKey: ["health"],
    queryFn: async () => {
      const { data } = await api.get<HealthResponse>("/health");
      return data;
    },
  });
}