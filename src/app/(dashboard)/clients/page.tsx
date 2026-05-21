"use client";

import { useEffect, useState } from "react";
import { Button, Input, Label, Card, CardContent, Badge } from "@/components/ui";
import { Plus, Users, Building2, Mail } from "lucide-react";
import toast from "react-hot-toast";

interface Client { id: string; name: string; email?: string; company?: string; }

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");

  function loadClients() {
    fetch("/api/clients").then(r => r.json()).then(setClients).finally(() => setLoading(false));
  }
  useEffect(() => { loadClients(); }, []);

  async function addClient(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    const res = await fetch("/api/clients", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, company }) });
    if (res.ok) {
      toast.success("Client added!");
      setName(""); setEmail(""); setCompany(""); setShowForm(false);
      loadClients();
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Clients</h1>
          <p className="text-gray-500 mt-1">Manage your clients</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}><Plus className="h-4 w-4" /> {showForm ? "Cancel" : "Add Client"}</Button>
      </div>

      {showForm && (
        <Card className="mb-6 max-w-lg">
          <CardContent className="py-5">
            <form onSubmit={addClient} className="space-y-4">
              <div><Label>Name *</Label><Input required value={name} onChange={e => setName(e.target.value)} placeholder="Client name" /></div>
              <div><Label>Email</Label><Input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="client@example.com" /></div>
              <div><Label>Company</Label><Input value={company} onChange={e => setCompany(e.target.value)} placeholder="Company name" /></div>
              <Button type="submit"><Plus className="h-4 w-4" /> Add Client</Button>
            </form>
          </CardContent>
        </Card>
      )}

      {loading ? <p className="text-gray-400">Loading...</p> : clients.length === 0 ? (
        <Card><CardContent className="py-12 text-center">
          <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900">No clients yet</h3>
          <p className="text-gray-500 mt-1">Add your first client to get started.</p>
        </CardContent></Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {clients.map(c => (
            <Card key={c.id} className="hover:shadow-md transition-shadow">
              <CardContent className="py-5">
                <h3 className="font-semibold text-gray-900">{c.name}</h3>
                {c.company && <p className="text-sm text-gray-500 flex items-center gap-1 mt-1"><Building2 className="h-3 w-3" /> {c.company}</p>}
                {c.email && <p className="text-sm text-gray-500 flex items-center gap-1 mt-1"><Mail className="h-3 w-3" /> {c.email}</p>}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
