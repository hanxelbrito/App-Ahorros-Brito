import { useState } from "react";
import Header from "../components/Header";
import Tabs from "../components/Tabs";
import AccountCardStack from "../components/AccountCardStack";
import MetricCard from "../components/MetricCard";
import GoalProgress from "../components/GoalProgress";
import TransactionsList from "../components/TransactionsList";
import CategorySummary from "../components/CategorySummary";
import PrimaryCta from "../components/PrimaryCta";
import { accounts, categorySummary, transactions } from "../data/mockData";
import { formatCurrency, getInitials } from "../lib/format";

type AccountTab = "tarjeta" | "cuenta";

export default function Home() {
  const [tab, setTab] = useState<AccountTab>("tarjeta");
  const account = accounts[0];

  return (
    <div className="mx-auto min-h-screen max-w-md pb-32">
      <Header initials={getInitials(account.holder)} />

      <div className="mt-5 px-5">
        <Tabs
          value={tab}
          onChange={setTab}
          options={[
            { value: "tarjeta", label: "Tarjetas" },
            { value: "cuenta", label: "Cuentas" },
          ]}
        />
      </div>

      <div className="mt-5">
        <AccountCardStack account={account} onAdd={() => {}} />
      </div>

      <div className="mt-8 flex gap-3 px-5">
        <MetricCard label="Gastado con esta tarjeta" value={formatCurrency(account.spent)} />
        <MetricCard label="Disponible" value={formatCurrency(account.available)} tone="secondary" />
      </div>

      <div className="mt-6 flex flex-col gap-3 px-5">
        <GoalProgress
          label="Gastado vs presupuesto"
          current={account.budgetSpent}
          total={account.budgetTotal}
          color="primary"
        />
        <GoalProgress
          label="Meta de ahorro"
          current={account.savingsSaved}
          total={account.savingsGoal}
          color="secondary"
        />
      </div>

      <div className="mt-8">
        <TransactionsList transactions={transactions} />
      </div>

      <div className="mt-8">
        <CategorySummary categories={categorySummary} />
      </div>

      <PrimaryCta label="Registrar gasto" />
    </div>
  );
}
