"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button, Badge, Card, CardContent } from "@/components/ui";
import { Plus, FileText, Download, Eye } from "lucide-react";
import { formatCurrency } from "@/lib/invoice-utils";
import { formatDate } from "@/lib/utils";

interface Invoice {
  id: string;
  invoiceNo: string;
  status: string;
  total: number;
  currency: string;
  issuedDate: string;
  client: { name: string };
}

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/invoices")
      .then((r) => r.json())
      .then(setInvoices)
      .finally(() => setLoading(false));
  }, []);

  const statusVariant = (s: string) => {
    if (s === "paid") return "success" as const;
    if (s === "sent") return "default" as const;
    if (s === "overdue") return "danger" as const;
    return "warning" as const;
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Invoices</h1>
          <p className="text-gray-500 mt-1">Manage your invoices</p>
        </div>
        <Link href="/invoices/new">
          <Button><Plus className="h-4 w-4" /> New Invoice</Button>
        </Link>
      </div>

      {loading ? (
        <p className="text-gray-400">Loading...</p>
      ) : invoices.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900">No invoices yet</h3>
            <p className="text-gray-500 mt-1 mb-4">Create your first invoice in seconds.</p>
            <Link href="/invoices/new">
              <Button><Plus className="h-4 w-4" /> Create Invoice</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Invoice</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Client</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{inv.invoiceNo}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{inv.client.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{formatDate(inv.issuedDate)}</td>
                  <td className="px-6 py-4"><Badge variant={statusVariant(inv.status)}>{inv.status}</Badge></td>
                  <td className="px-6 py-4 text-sm text-right font-medium">{formatCurrency(inv.total, inv.currency)}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Link href={`/invoices/${inv.id}`}>
                        <Button variant="ghost" size="sm"><Eye className="h-4 w-4" /></Button>
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
