interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

export function calcTotals(items: InvoiceItem[], taxRate: number) {
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const taxAmount = (subtotal * taxRate) / 100;
  const total = subtotal + taxAmount;
  return { subtotal: round(subtotal), taxAmount: round(taxAmount), total: round(total) };
}

export function generateInvoiceNo(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const seq = String(Math.floor(Math.random() * 9999)).padStart(4, "0");
  return `INV-${y}${m}-${seq}`;
}

export function formatCurrency(amount: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount);
}

function round(n: number): number {
  return Math.round(n * 100) / 100;
}
