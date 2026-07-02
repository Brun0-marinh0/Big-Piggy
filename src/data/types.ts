export type TransactionType = "income" | "expense" | "transfer";

export type Transaction = {
  id: string;
  accountId: string;
  categoryId: string | null;
  amount: number;
  type: TransactionType;
  description: string;
  date: string;
};

export type Category = {
  id: string;
  name: string;
  icon: string;
  color: string;
};

export type EnrichedTransaction = Transaction & {
  account: Account | undefined;
  category: Category | undefined;
};

export type Account = {
  id: string;
  name: string;
  balance: number;
  color: string;
  icon: string;
};

export type Alert = {
  id: string;
  type: string;
  message: string;
  date: string;
};
