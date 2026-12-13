import { Suspense } from "react";
import { DeskBuddyWorkspace } from "@/components/deskbuddy/DeskBuddyWorkspace";
import { normalizeDeviceId } from "@/lib/device-transport";

async function DeviceRouteLoader({
  params,
}: {
  params: Promise<{ deviceId: string }>;
}) {
  const { deviceId } = await params;
  return <DeskBuddyWorkspace initialDeviceId={normalizeDeviceId(deviceId)} />;
}

export default function DevicePage({
  params,
}: {
  params: Promise<{ deviceId: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#09090B] flex items-center justify-center text-zinc-400 text-sm font-mono">
          BOOTING DESKBUDDY TWIN...
        </main>
      }
    >
      <DeviceRouteLoader params={params} />
    </Suspense>
  );
}
