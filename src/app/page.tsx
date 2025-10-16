'use client';

import { useState, useEffect } from 'react';
import Header from "@/components/Header";
import ExpenseChart from '@/components/ExpenseChart';
import { Transaction, Budget } from '@/lib/types';

export default function Home() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);

  useEffect(() => {
    fetch('/api/transactions')
      .then((res) => res.json())
      .then(setTransactions);
    fetch('/api/budgets')
      .then((res) => res.json())
      .then(setBudgets);
  }, []);

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  const expenseByCategory = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {} as Record<string, number>);

  const chartData = Object.entries(expenseByCategory).map(([name, value]) => ({ name, value }));

  return (
    <div>
      <Header />
      <main className="container mx-auto p-4">
        <h2 className="text-3xl font-bold mb-4">Dashboard</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-800 p-4 rounded-lg">
            <h3 className="text-lg font-semibold">Total Income</h3>
            <p className="text-2xl text-green-500">${totalIncome.toFixed(2)}</p>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg">
            <h3 className="text-lg font-semibold">Total Expenses</h3>
            <p className="text-2xl text-red-500">${totalExpenses.toFixed(2)}</p>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg">
            <h3 className="text-lg font-semibold">Balance</h3>
            <p className="text-2xl">${balance.toFixed(2)}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Recent Transactions</h3>
            <div className="bg-gray-800 p-4 rounded-lg">
              <ul>
                {transactions.slice(-5).reverse().map((transaction) => (
                  <li key={transaction.id} className="flex justify-between py-2 border-b border-gray-700">
                    <div>
                      <p className="font-semibold">{transaction.category}</p>
                      <p className="text-sm text-gray-400">{transaction.description}</p>
                    </div>
                    <div className="text-right">
                      <p className={transaction.type === 'income' ? 'text-green-500' : 'text-red-500'}>
                        {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                      </p>
                      <p className="text-sm text-gray-400">{new Date(transaction.date).toLocaleDateString()}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4">Expenses by Category</h3>
            <div className="bg-gray-800 p-4 rounded-lg">
              <ExpenseChart data={chartData} />
            </div>
          </div>
        </div>
        
        <div className="mt-8">
            <h3 className="text-2xl font-bold mb-4">Budget Overview</h3>
            <div className="bg-gray-800 p-4 rounded-lg">
                {budgets.map(budget => {
                    const spent = expenseByCategory[budget.category] || 0;
                    const percentage = (spent / budget.amount) * 100;
                    return (
                        <div key={budget.id} className="mb-4">
                            <div className="flex justify-between mb-1">
                                <span className="font-semibold">{budget.category}</span>
                                <span>${spent.toFixed(2)} / ${budget.amount.toFixed(2)}</span>
                            </div>
                            <div className="w-full bg-gray-700 rounded-full h-4">
                                <div 
                                    className="bg-blue-500 h-4 rounded-full" 
                                    style={{ width: `${Math.min(percentage, 100)}%` }}
                                ></div>
                            </div>
                        </div>
                    )
                })}
            </div>
          </div>
      </main>
    </div>
  );
}
