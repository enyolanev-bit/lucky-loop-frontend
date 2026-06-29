import { getRun } from "@/lib/oracle-data"
import { OracleProvider } from "@/components/oracle/oracle-provider"
import { Sidebar } from "@/components/oracle/sidebar"
import { OracleHeader } from "@/components/oracle/oracle-header"
import { MainView } from "@/components/oracle/main-view"
import { StatusBar } from "@/components/oracle/status-bar"

export default async function OraclePage() {
  const run = await getRun()

  return (
    <OracleProvider run={run}>
      <div className="ledger relative min-h-screen overflow-hidden bg-background text-foreground">
        <div className="relative flex">
          <Sidebar />
          <main className="flex-1 space-y-4 p-4">
            <OracleHeader />
            <MainView />
            <StatusBar />
          </main>
        </div>
      </div>
    </OracleProvider>
  )
}
