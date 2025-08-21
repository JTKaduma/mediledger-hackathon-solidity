"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount } from "wagmi";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

type Role = "patient" | "hospital";

interface MedLedgerAccount {
  address: string;
  role: Role;
  id: string;
}

export default function Home() {
  const router = useRouter();
  const { address, isConnected } = useAccount();
  const [showRoleModal, setShowRoleModal] = useState(false);

  const generateUniqueId = (walletAddress: string): string => {
    const timestamp = Date.now().toString();
    const input = walletAddress + timestamp;
    let hash = 0;
    for (let i = 0; i < input.length; i++) {
      hash = (hash << 5) - hash + input.charCodeAt(i);
      hash |= 0;
    }
    return `MED-${Math.abs(hash).toString(16).padStart(8, "0")}`.toUpperCase();
  };

  useEffect(() => {
    if (!isConnected || !address) {
      setShowRoleModal(false);
      return;
    }

    const records: MedLedgerAccount[] = JSON.parse(
      localStorage.getItem("medledger_records") || "[]"
    );

    const existingAccount = records.find((acc) => acc.address === address);

    if (existingAccount) {
      localStorage.setItem(
        "medledger_account",
        JSON.stringify(existingAccount)
      );
      router.push(`/${existingAccount.role}/dashboard`);
    } else {
      setShowRoleModal(true);
    }
  }, [address, isConnected, router]);

  const handleRoleSelect = (selectedRole: Role) => {
    if (!address) return;

    const uniqueId = generateUniqueId(address);

    const newAccount: MedLedgerAccount = {
      address,
      role: selectedRole,
      id: uniqueId,
    };

    localStorage.setItem("medledger_account", JSON.stringify(newAccount));

    const records: MedLedgerAccount[] = JSON.parse(
      localStorage.getItem("medledger_records") || "[]"
    );
    records.push(newAccount);
    localStorage.setItem("medledger_records", JSON.stringify(records));

    setShowRoleModal(false);
    router.push(`/${selectedRole}/dashboard`);
  };

  return (
    <section className="flex justify-center items-center h-screen">
      <div className="m-auto bg-white flex flex-col justify-center items-center gap-y-6">
        <h1 className="text-black font-bold text-4xl">Welcome to MediLedger</h1>
        <h4 className="text-black font-medium text-2xl mt-4">
          Your Number 1 Decentralised Health Record Keeper
        </h4>

        <ConnectButton />

        {showRoleModal && (
          <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex justify-center items-center">
            <div className="bg-blue-400 p-6 rounded-lg flex flex-col gap-y-4">
              <h2 className="text-white text-xl font-bold">Select Your Role</h2>
              <button
                onClick={() => handleRoleSelect("patient")}
                className="py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded"
              >
                I am a Patient
              </button>
              <button
                onClick={() => handleRoleSelect("hospital")}
                className="py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded"
              >
                I am a Hospital
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
