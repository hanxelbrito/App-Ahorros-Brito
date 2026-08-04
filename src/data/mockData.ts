import type { Account, CategorySummaryItem, Transaction } from "../types";

export const accounts: Account[] = [
  {
    id: "acc-1",
    kind: "tarjeta",
    name: "Cuenta principal",
    maskedNumber: "•••• 4521",
    holder: "Hanxel M.",
    expiry: "08/29",
    network: "Visa",
    spent: 2340,
    available: 4660,
    budgetSpent: 2340,
    budgetTotal: 3000,
    savingsSaved: 1200,
    savingsGoal: 2000,
  },
];

export const transactions: Transaction[] = [
  {
    id: "tx-1",
    merchant: "Supermercado Nacional",
    amount: -85,
    date: "Hoy",
    category: "Comida",
  },
  {
    id: "tx-2",
    merchant: "Uber",
    amount: -12,
    date: "Ayer",
    category: "Transporte",
  },
  {
    id: "tx-3",
    merchant: "Netflix",
    amount: -15,
    date: "1 ago",
    category: "Entretenimiento",
  },
];

export const categorySummary: CategorySummaryItem[] = [
  { id: "cat-comida", name: "Comida", amount: 680, percentOfGoal: 68, color: "primary" },
  { id: "cat-transporte", name: "Transporte", amount: 210, percentOfGoal: 42, color: "secondary" },
  { id: "cat-entretenimiento", name: "Entretenimiento", amount: 95, percentOfGoal: 31, color: "tertiary" },
];
