import type { Metadata } from "next"
import Dashboard from "@/components/dashboard"

export const metadata: Metadata = {
  title: "CRM Monitoring Dashboard",
  description: "Monitor CRM leads and campaign throughput time",
}

export default function DashboardPage() {
  return <Dashboard />
}
