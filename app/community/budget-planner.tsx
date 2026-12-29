"use client";

import { useMemo, useState } from "react";
import styles from "./community.module.css";

const fields = [
  { key: "housing", label: "Rent / housing" },
  { key: "utilities", label: "Utilities & phone" },
  { key: "food", label: "Groceries & essentials" },
  { key: "transport", label: "Transportation" },
  { key: "debt", label: "Debt & minimum payments" },
  { key: "other", label: "Other monthly costs" },
] as const;

type ExpenseKey = typeof fields[number]["key"];
type Expenses = Record<ExpenseKey, number>;

const money = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });

export default function BudgetPlanner() {
  const [income, setIncome] = useState(0);
  const [expenses, setExpenses] = useState<Expenses>({ housing: 0, utilities: 0, food: 0, transport: 0, debt: 0, other: 0 });
  const total = useMemo(() => Object.values(expenses).reduce((sum, value) => sum + value, 0), [expenses]);
  const remaining = income - total;

  function updateExpense(key: ExpenseKey, value: string) {
    setExpenses(current => ({ ...current, [key]: Math.max(0, Number(value) || 0) }));
  }

  return <section className={styles.planner} aria-label="Monthly budget calculator">
    <div className={styles.plannerTop}><span>MONTHLY BUDGET / CAD</span><span>PRIVATE ON THIS PAGE</span></div>
    <label className={styles.incomeField}>Monthly take-home income
      <span className={styles.inputWrap}><b>$</b><input type="number" min="0" inputMode="decimal" value={income || ""} onChange={event => setIncome(Math.max(0, Number(event.target.value) || 0))} placeholder="0" /></span>
    </label>
    <div className={styles.expenseGrid}>{fields.map(field=><label key={field.key}>{field.label}<span className={styles.inputWrap}><b>$</b><input type="number" min="0" inputMode="decimal" value={expenses[field.key] || ""} onChange={event => updateExpense(field.key, event.target.value)} placeholder="0" /></span></label>)}</div>
    <div className={styles.totals}>
      <div><span>ESTIMATED MONTHLY COSTS</span><strong>{money.format(total)}</strong></div>
      <div className={remaining < 0 ? styles.negative : styles.balance}><span>{remaining < 0 ? "AMOUNT OVER INCOME" : "ESTIMATED REMAINING"}</span><strong>{money.format(Math.abs(remaining))}</strong></div>
    </div>
    <button type="button" className={styles.reset} onClick={() => { setIncome(0); setExpenses({ housing: 0, utilities: 0, food: 0, transport: 0, debt: 0, other: 0 }); }}>Reset planner ↺</button>
  </section>;
}
