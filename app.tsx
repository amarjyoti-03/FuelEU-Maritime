import React, { useState } from "react";
import RoutesTab from "./tabs/RoutesTab";
import CompareTab from "./tabs/CompareTab";
import BankingTab from "./tabs/BankingTab";
import PoolingTab from "./tabs/PoolingTab";

const tabs = ["Routes", "Compare", "Banking", "Pooling"] as const;
type Tab = (typeof tabs)[number];

export default function App() {
  const [active, setActive] = useState<Tab>("Routes");
  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Fuel EU Maritime — Compliance Dashboard</h1>
      </header>
      <nav className="mb-4 flex gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActive(t)}
            className={`px-4 py-2 rounded ${active === t ? "bg-blue-600 text-white" : "bg-white border"}`}
          >
            {t}
          </button>
        ))}
      </nav>

      <main className="bg-white p-4 rounded shadow">
        {active === "Routes" && <RoutesTab />}
        {active === "Compare" && <CompareTab />}
        {active === "Banking" && <BankingTab />}
        {active === "Pooling" && <PoolingTab />}
      </main>
    </div>
  );
}
