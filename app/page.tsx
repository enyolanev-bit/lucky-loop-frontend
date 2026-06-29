import { getRun } from "@/lib/oracle-data"
import { LandingPage } from "@/components/landing/landing-page"

export default async function Page() {
  const run = await getRun()
  return <LandingPage run={run} />
}
