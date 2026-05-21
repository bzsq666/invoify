"use client";

import { useEffect, useState, useRef } from "react";
import { useParams } from "next/navigation";
import { Button, Badge } from "@/components/ui";
import { ArrowLeft, Download, Printer } from "lucide-react";
import Link from "next/link";
import { formatCurrency } from "@/lib/invoice-utils";
import { formatDate } from "@/lib/utils";

interface InvoiceData {
  id: string; invoiceNo: string; status: string; currency: string;
  taxRate: number; subtotal: number; taxAmount: number; total: number;
  notes?: string; issuedDate: string; dueDate?: string;
  client: { name: string; email?: string; company?: string; address?: string };
  items: { description: string; quantity: number; unitPrice: number; amount: number }[];
}

export default function InvoiceDetailPage() {
  const { id } = useParams();
  const [invoice, setInvoice] = useState<InvoiceData | null>(null);
  const printRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch(`/api/invoices/${id}`).then(r => r.json()).then(setInvoice);
  }, [id]);

  if (!invoice) return <p className="text-gray-400">Loading...</p>;

  const inv = invoice;

  async function downloadPDF() {
    const { default: jsPDF } = await import("jspdf");
    const { default: html2canvas } = await import("html2canvas");
    if (!printRef.current) return;
    const canvas = await html2canvas(printRef.current, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const w = pdf.internal.pageSize.getWidth();
    const h = (canvas.height * w) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, w, h);
    pdf.save(`${inv.invoiceNo}.pdf`);
  }

  function printInvoice() {
    window.print();
  }

  const statusV = (s: string) => {
    if (s === "paid") return "success" as const;
    if (s === "sent") return "default" as const;
    return "warning" as const;
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <Link href="/invoices" className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700">
          <ArrowLeft className="h-4 w-4" /> Back to Invoices
        </Link>
        <div className="flex gap-3">
          <Button variant="outline" onClick={printInvoice}><Printer className="h-4 w-4" /> Print</Button>
          <Button onClick={downloadPDF}><Download className="h-4 w-4" /> Download PDF</Button>
        </div>
      </div>

      <div ref={printRef} className="bg-white rounded-xl border border-gray-200 p-8 max-w-3xl mx-auto">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">INVOICE</h1>
            <p className="text-gray-500 mt-1">{inv.invoiceNo}</p>
          </div>
          <Badge variant={statusV(inv.status)} className="text-sm px-3 py-1">{inv.status}</Badge>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <p className="text-sm font-medium text-gray-500">From</p>
            <p className="font-semibold text-gray-900">Invoify</p>
            <p className="text-sm text-gray-500">hello@invoify.app</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Bill To</p>
            <p className="font-semibold text-gray-900">{inv.client.name}</p>
            {inv.client.company && <p className="text-sm text-gray-600">{inv.client.company}</p>}
            {inv.client.email && <p className="text-sm text-gray-500">{inv.client.email}</p>}
            {inv.client.address && <p className="text-sm text-gray-500">{inv.client.address}</p>}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <p className="text-sm text-gray-500">Issue Date</p>
            <p className="font-medium">{formatDate(inv.issuedDate)}</p>
          </div>
          {inv.dueDate && (
            <div>
              <p className="text-sm text-gray-500">Due Date</p>
              <p className="font-medium">{formatDate(inv.dueDate)}</p>
            </div>
          )}
        </div>

        <table className="w-full mb-6">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 text-xs font-medium text-gray-500 uppercase">Description</th>
              <th className="text-right py-3 text-xs font-medium text-gray-500 uppercase">Qty</th>
              <th className="text-right py-3 text-xs font-medium text-gray-500 uppercase">Price</th>
              <th className="text-right py-3 text-xs font-medium text-gray-500 uppercase">Amount</th>
            </tr>
          </thead>
          <tbody>
            {inv.items.map((item, i) => (
              <tr key={i} className="border-b border-gray-100">
                <td className="py-3 text-sm">{item.description}</td>
                <td className="py-3 text-sm text-right">{item.quantity}</td>
                <td className="py-3 text-sm text-right">{formatCurrency(item.unitPrice, inv.currency)}</td>
                <td className="py-3 text-sm text-right font-medium">{formatCurrency(item.amount, inv.currency)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-end">
          <div className="w-64 space-y-2">
            <div className="flex justify-between text-sm"><span className="text-gray-500">Subtotal</span><span>{formatCurrency(inv.subtotal, inv.currency)}</span></div>
            <div className="flex justify-between text-sm"><span className="text-gray-500">Tax ({inv.taxRate}%)</span><span>{formatCurrency(inv.taxAmount, inv.currency)}</span></div>
            <div className="flex justify-between font-bold text-lg border-t border-gray-200 pt-2"><span>Total</span><span>{formatCurrency(inv.total, inv.currency)}</span></div>
          </div>
        </div>

        {inv.notes && (
          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm font-medium text-gray-700 mb-1">Notes</p>
            <p className="text-sm text-gray-600 whitespace-pre-wrap">{inv.notes}</p>
          </div>
        )}
      </div>
    </div>
  );
}
