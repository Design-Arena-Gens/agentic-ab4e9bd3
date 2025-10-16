'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import { Budget } from '@/lib/types';

export default function BudgetsPage() {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7)); // YYYY-MM

  useEffect(() => {
    fetch('/api/budgets')
      .then((res) => res.json())
      .then(setBudgets);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newBudget = {
      category,
      amount: parseFloat(amount),
      month,
    };
    const response = await fetch('/api/budgets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newBudget),
    });
    const addedBudget = await response.json();
    setBudgets([...budgets, addedBudget]);
    setCategory('');
    setAmount('');
  };

  return (
    <div>
      <Header />
      <main className="container mx-auto p-4">
        <h2 className="text-3xl font-bold mb-4">Budgets</h2>

        <div className="mb-8">
          <h3 className="text-2xl font-bold mb-4">Add New Budget</h3>
          <form onSubmit={handleSubmit} className="bg-gray-800 p-4 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="category" className="block mb-2">Category</label>
                <input type="text" id="category" value={category} onChange={(e) => setCategory(e.target.value)} className="w-full p-2 rounded bg-gray-700" placeholder="Category" />
              </div>
              <div>
                <label htmlFor="amount" className="block mb-2">Amount</label>
                <input type="number" id="amount" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full p-2 rounded bg-gray-700" placeholder="Amount" />
              </div>
              <div>
                <label htmlFor="month" className="block mb-2">Month</label>
                <input type="month" id="month" value={month} onChange={(e) => setMonth(e.target.value)} className="w-full p-2 rounded bg-gray-700" />
              </div>
            </div>
            <button type="submit" className="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
              Add Budget
            </button>
          </form>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-4">All Budgets</h3>
          <div className="bg-gray-800 p-4 rounded-lg">
            <ul>
              {budgets.map((budget) => (
                <li key={budget.id} className="flex justify-between py-2 border-b border-gray-700">
                  <div>
                    <p className="font-semibold">{budget.category}</p>
                    <p className="text-sm text-gray-400">{budget.month}</p>
                  </div>
                  <p className="text-lg">${budget.amount.toFixed(2)}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
