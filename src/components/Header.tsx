import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-gray-800 p-4">
      <nav className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          <Link href="/">Budget App</Link>
        </h1>
        <ul className="flex space-x-4">
          <li>
            <Link href="/" className="hover:text-gray-400">Dashboard</Link>
          </li>
          <li>
            <Link href="/transactions" className="hover:text-gray-400">Transactions</Link>
          </li>
          <li>
            <Link href="/budgets" className="hover:text-gray-400">Budgets</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
