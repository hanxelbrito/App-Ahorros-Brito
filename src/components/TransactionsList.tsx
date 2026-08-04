import type { Transaction } from "../types";
import SectionHeader from "./SectionHeader";
import TransactionItem from "./TransactionItem";

interface TransactionsListProps {
  transactions: Transaction[];
  onSeeMore?: () => void;
}

export default function TransactionsList({ transactions, onSeeMore }: TransactionsListProps) {
  return (
    <section className="px-5">
      <SectionHeader title="Transacciones recientes" actionLabel="Ver más" onAction={onSeeMore} />
      <div className="flex flex-col gap-2">
        {transactions.map((tx) => (
          <TransactionItem key={tx.id} {...tx} />
        ))}
      </div>
    </section>
  );
}
