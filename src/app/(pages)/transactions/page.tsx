'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import { Transaction } from '@/lib/types';

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    fetch('/api/transactions')
      .then((res) => res.json())
      .then(setTransactions);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newTransaction = {
      type,
      amount: parseFloat(amount),
      date: new Date().toISOString(),
      category,
      description,
    };
    const response = await fetch('/api/transactions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newTransaction),
    });
    const addedTransaction = await response.json();
    setTransactions([...transactions, addedTransaction]);
    setAmount('');
    setCategory('');
    setDescription('');
  };

  return (
    <div>
      <Header />
      <main className="container mx-auto p-4">
        <h2 className="text-3xl font-bold mb-4">Transactions</h2>

        <div className="mb-8">
          <h3 className="text-2xl font-bold mb-4">Add New Transaction</h3>
          <form onSubmit={handleSubmit} className="bg-gray-800 p-4 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="type" className="block mb-2">Type</label>
                <select id="type" value={type} onChange={(e) => setType(e.target.value as 'income' | 'expense')} className="w-full p-2 rounded bg-gray-700">
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>
              <div>
                <label htmlFor="amount" className="block mb-2">Amount</label>
                <input type="number" id="amount" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full p-2 rounded bg-gray-700" placeholder="Amount" />
              </div>
              <div>
                <label htmlFor="category" className="block mb-2">Category</label>
                <input type="text" id="category" value={category} onChange={(e) => setCategory(e.target.value)} className="w-full p-2 rounded bg-gray-700" placeholder="Category" />
              </div>
              <div>
                <label htmlFor="description" className="block mb-2">Description</label>
                <input type="text" id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full p-2 rounded bg-gray-700" placeholder="Description" />
              </div>
            </div>
            <button type="submit" className="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
              Add Transaction
            </button>
          </form>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-4">All Transactions</h3>
          <div className="bg-gray-800 p-4 rounded-lg">
            <ul>
              {transactions.map((transaction) => (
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
      </main>
    </div>
  );
}
