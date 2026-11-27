import Link from 'next/link';
import type { ReactNode } from 'react';

export default function Layout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="w-full bg-blue-600 p-6 text-white md:w-64">
        <h1 className="mb-10 text-3xl font-bold">
          ACME
        </h1>

        <nav className="space-y-4">
          <Link
            href="/dashboard"
            className="block rounded-lg p-3 hover:bg-blue-700"
          >
            Home
          </Link>

          <Link
            href="/dashboard/invoices"
            className="block rounded-lg p-3 hover:bg-blue-700"
          >
            Invoices
          </Link>
        </nav>
      </aside>

      <main className="min-w-0 flex-1">
        {children}
      </main>
    </div>
  );
}
