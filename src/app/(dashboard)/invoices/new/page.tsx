"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button, Input, Label } from "@/components/ui";
import { Plus, Trash2, Save, Send } from "lucide-react";
import toast from "react-hot-toast";

interface Client { id: string; name: string; }
interface Item { description: string; quantity: number; unitPrice: number; }

export default function NewInvoicePage() {
  const router = useRouter();
  const [clients, setClients] = useState<Client[]>([]);
  const [clientId, setClientId] = useState("");
  const [items, setItems] = useState<Item[]>([{ description: "", quantity: 1, unitPrice: 0 }]);
  const [taxRate, setTaxRate] = useState(0);
  const [currency, setCurrency] = useState("USD");
  const [notes, setNotes] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [saving, setSaving] = useState(false);
  const [showNewClient, setShowNewClient] = useState(false);
  const [newClientName, setNewClientName] = useState("");

  useEffect(() => {
    fetch("/api/clients").then(r => r.json()).then(setClients);
  }, []);

  function addItem() { setItems([...items, { description: "", quantity: 1, unitPrice: 0 }]); }
  function removeItem(i: number) { setItems(items.filter((_, idx) => idx !== i)); }
  function updateItem(i: number, field: keyof Item, value: string | number) {
    setItems(items.map((item, idx) => idx === i ? { ...item, [field]: value } : item));
  }

  const subtotal = items.reduce((s, i) => s + i.quantity * i.unitPrice, 0);
  const taxAmount = (subtotal * taxRate) / 100;
  const total = subtotal + taxAmount;

  async function createClient() {
    if (!newClientName.trim()) return;
    const res = await fetch("/api/clients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newClientName }),
    });
    if (res.ok) {
      const c = await res.json();
      setClients([...clients, c]);
      setClientId(c.id);
      setShowNewClient(false);
      setNewClientName("");
    }
  }

  async function saveInvoice(status = "draft") {
    if (!clientId) { toast.error("Please select a client"); return; }
    if (items.some(i => !i.description)) { toast.error("All items need a description"); return; }

    setSaving(true);
    const res = await fetch("/api/invoices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clientId, items, taxRate, currency, notes, dueDate, status }),
    });
    if (res.ok) {
      toast.success(status === "sent" ? "Invoice sent!" : "Invoice saved!");
      router.push("/invoices");
    } else {
      toast.error("Failed to save invoice");
    }
    setSaving(false);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">New Invoice</h1>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => saveInvoice("draft")} loading={saving}>
            <Save className="h-4 w-4" /> Save Draft
          </Button>
          <Button onClick={() => saveInvoice("sent")} loading={saving}>
            <Send className="h-4 w-4" /> Save & Send
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-gray-900">Items</h2>
              <Button variant="outline" size="sm" onClick={addItem}><Plus className="h-3 w-3" /> Add Item</Button>
            </div>
            {items.map((item, i) => (
              <div key={i} className="flex gap-3 mb-3 items-start">
                <div className="flex-1">
                  <Input placeholder="Description" value={item.description} onChange={e => updateItem(i, "description", e.target.value)} />
                </div>
                <Input type="number" placeholder="Qty" value={item.quantity} onChange={e => updateItem(i, "quantity", Number(e.target.value))} className="w-20" />
                <Input type="number" placeholder="Price" value={item.unitPrice} onChange={e => updateItem(i, "unitPrice", Number(e.target.value))} className="w-28" />
                <Button variant="ghost" size="sm" onClick={() => removeItem(i)} disabled={items.length === 1}>
                  <Trash2 className="h-4 w-4 text-red-400" />
                </Button>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <Label>Notes</Label>
            <textarea className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm h-24 resize-none" placeholder="Payment terms, bank details..." value={notes} onChange={e => setNotes(e.target.value)} />
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Details</h2>
            <div className="space-y-3">
              <div>
                <Label>Client</Label>
                {showNewClient ? (
                  <div className="flex gap-2 mt-1">
                    <Input placeholder="Client name" value={newClientName} onChange={e => setNewClientName(e.target.value)} />
                    <Button size="sm" onClick={createClient}>Add</Button>
                  </div>
                ) : (
                  <div className="flex gap-2 mt-1">
                    <select className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm" value={clientId} onChange={e => setClientId(e.target.value)}>
                      <option value="">Select client...</option>
                      {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                    <Button variant="outline" size="sm" onClick={() => setShowNewClient(true)}>+</Button>
                  </div>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><Label>Currency</Label>
                  <select className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={currency} onChange={e => setCurrency(e.target.value)}>
                    <option value="USD">USD</option><option value="EUR">EUR</option><option value="GBP">GBP</option><option value="CNY">CNY</option>
                  </select>
                </div>
                <div><Label>Tax Rate (%)</Label><Input type="number" value={taxRate} onChange={e => setTaxRate(Number(e.target.value))} /></div>
              </div>
              <div><Label>Due Date</Label><Input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} /></div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl border border-gray-200 p-6">
            <div className="flex justify-between text-sm mb-2"><span className="text-gray-500">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between text-sm mb-2"><span className="text-gray-500">Tax ({taxRate}%)</span><span>${taxAmount.toFixed(2)}</span></div>
            <div className="flex justify-between font-bold text-lg border-t border-gray-200 pt-2 mt-2"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
