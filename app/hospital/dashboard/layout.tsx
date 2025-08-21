"use client";

import { HospitalNav } from "@/components/HospitalNav";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount } from "wagmi";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function HospitalDashboard({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isConnected } = useAccount();
  const router = useRouter();
  useEffect(() => {
    if (!isConnected) {
      router.push("/");
    }
  }, [isConnected, router]);

  return (
    <section className="flex flex-row w-screen h-screen">
      <HospitalNav />
      <section className="w-[80vw] h-screen flex flex-col bg-blue-300/10 overflow-y-auto px-7">
        <div className="flex justify-end w-full p-4">
          <ConnectButton showBalance={false} accountStatus="address" />
        </div>
        {children}
      </section>
    </section>
  );
}
