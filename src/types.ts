export type AccountKind = "tarjeta" | "cuenta";

export interface Account {
  id: string;
  kind: AccountKind;
  name: string;
  maskedNumber: string;
  holder: string;
  expiry: string;
  network: string;
  spent: number;
  available: number;
  budgetSpent: number;
  budgetTotal: number;
  savingsSaved: number;
  savingsGoal: number;
}

export interface Transaction {
  id: string;
  merchant: string;
  amount: number;
  date: string;
  category: string;
}

export interface CategorySummaryItem {
  id: string;
  name: string;
  amount: number;
  percentOfGoal: number;
  color: "primary" | "secondary" | "tertiary";
}
