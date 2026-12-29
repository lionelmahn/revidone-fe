import { SystemStatus } from "@/components/system-status";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-3xl font-semibold">ReviDone</h1>
      <SystemStatus />
    </main>
  );
}
