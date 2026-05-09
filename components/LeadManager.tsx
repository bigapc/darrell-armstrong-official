"use client";

import { useEffect, useState } from "react";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

type LeadType = "school" | "speaking" | "contact";

type Lead = {
  id: string;
  lead_type: LeadType;
  name?: string | null;
  organization?: string | null;
  email?: string | null;
  phone?: string | null;
  status?: string | null;
  message?: string | null;
  created_at?: string | null;
  book_title?: string | null;
  quantity?: string | null;
  event_type?: string | null;
  event_date?: string | null;
  request_type?: string | null;
};

const statusOptions = ["new", "contacted", "scheduled", "completed", "closed"];

function formatDate(value?: string | null) {
  if (!value) return "No date";
  return new Date(value).toLocaleString();
}

export default function LeadManager() {
  const [activeType, setActiveType] = useState<LeadType>("school");
  const [statusFilter, setStatusFilter] = useState("all");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");

  async function queryLeads(type: LeadType, filter: string) {
    if (!isSupabaseConfigured) {
      return {
        leads: [] as Lead[],
        errorNotice: "Supabase is not configured yet. Add real keys in .env.local.",
      };
    }

    const table =
      type === "school"
        ? "school_requests"
        : type === "speaking"
          ? "speaking_requests"
          : "contact_requests";

    let query = supabase.from(table).select("*").order("created_at", {
      ascending: false,
    });

    if (filter !== "all") {
      query = query.eq("status", filter);
    }

    const { data, error } = await query;

    if (error) {
      return {
        leads: [] as Lead[],
        errorNotice: "Could not load leads. Check owner permissions.",
      };
    }

    const typedLeads = (data || []).map((item) => ({
      ...(item as Omit<Lead, "lead_type">),
      lead_type: type,
    }));

    return { leads: typedLeads, errorNotice: "" };
  }

  async function loadLeads() {
    setLoading(true);
    setNotice("");

    const result = await queryLeads(activeType, statusFilter);

    setLeads(result.leads);
    setSelectedLead(result.leads[0] || null);
    if (result.errorNotice) {
      setNotice(result.errorNotice);
    }
    setLoading(false);
  }

  useEffect(() => {
    let canceled = false;

    async function syncLeadsForFilters() {
      const result = await queryLeads(activeType, statusFilter);
      if (canceled) return;

      setLeads(result.leads);
      setSelectedLead(result.leads[0] || null);
      if (result.errorNotice) {
        setNotice(result.errorNotice);
      }
      setLoading(false);
    }

    void syncLeadsForFilters();

    return () => {
      canceled = true;
    };
  }, [activeType, statusFilter]);

  async function updateLeadStatus(lead: Lead, newStatus: string) {
    const table =
      lead.lead_type === "school"
        ? "school_requests"
        : lead.lead_type === "speaking"
          ? "speaking_requests"
          : "contact_requests";

    const { error } = await supabase
      .from(table)
      .update({ status: newStatus })
      .eq("id", lead.id);

    if (error) {
      setNotice("Status update failed.");
      return;
    }

    setNotice("Lead status updated.");
    await loadLeads();
  }

  return (
    <div className="mt-12 rounded-[2rem] border border-red-900/40 bg-zinc-950 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
            Lead Management
          </p>
          <h2 className="mt-3 text-3xl font-black">APC Business Lead Inbox</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Review school requests, speaking requests, and contact messages.
          </p>
        </div>

        <button
          onClick={loadLeads}
          className="rounded-full border border-yellow-400 px-5 py-3 text-sm font-black text-yellow-400 hover:bg-yellow-400 hover:text-black"
        >
          Refresh Leads
        </button>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        {[
          { label: "School / Bulk", value: "school" },
          { label: "Speaking", value: "speaking" },
          { label: "Contact", value: "contact" },
        ].map((tab) => (
          <button
            key={tab.value}
            onClick={() => {
              setLoading(true);
              setNotice("");
              setActiveType(tab.value as LeadType);
            }}
            className={`rounded-full px-5 py-3 text-sm font-black ${
              activeType === tab.value
                ? "bg-red-700 text-white"
                : "border border-red-900/60 text-zinc-300 hover:bg-red-700"
            }`}
          >
            {tab.label}
          </button>
        ))}

        <select
          value={statusFilter}
          onChange={(e) => {
            setLoading(true);
            setNotice("");
            setStatusFilter(e.target.value);
          }}
          className="rounded-full border border-zinc-700 bg-black px-5 py-3 text-sm font-black text-white outline-none"
        >
          <option value="all">All Statuses</option>
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      {notice && (
        <p className="mt-5 rounded-xl border border-yellow-500/40 bg-yellow-500/10 p-4 text-sm font-bold text-yellow-300">
          {notice}
        </p>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="max-h-[720px] overflow-y-auto rounded-3xl border border-zinc-800 bg-black p-4">
          {loading ? (
            <p className="p-4 text-zinc-400">Loading leads...</p>
          ) : leads.length === 0 ? (
            <p className="p-4 text-zinc-500">No leads found.</p>
          ) : (
            <div className="grid gap-3">
              {leads.map((lead) => (
                <button
                  key={lead.id}
                  onClick={() => setSelectedLead(lead)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    selectedLead?.id === lead.id
                      ? "border-yellow-400 bg-yellow-400/10"
                      : "border-zinc-800 bg-zinc-950 hover:border-red-700"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-black text-white">
                      {lead.organization || lead.name || "Unnamed Lead"}
                    </p>
                    <span className="rounded-full bg-red-700 px-3 py-1 text-xs font-black uppercase">
                      {lead.status || "new"}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-zinc-400">{lead.email}</p>

                  <p className="mt-2 text-xs uppercase tracking-wide text-yellow-400">
                    {activeType === "school"
                      ? lead.book_title || "School request"
                      : activeType === "speaking"
                        ? lead.event_type || "Speaking request"
                        : lead.request_type || "Contact request"}
                  </p>

                  <p className="mt-2 text-xs text-zinc-600">
                    {formatDate(lead.created_at)}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-3xl border border-zinc-800 bg-black p-6">
          {!selectedLead ? (
            <p className="text-zinc-500">Select a lead to view details.</p>
          ) : (
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.3em] text-red-500">
                    Lead Details
                  </p>
                  <h3 className="mt-3 text-3xl font-black">
                    {selectedLead.organization || selectedLead.name || "Unnamed Lead"}
                  </h3>
                  <p className="mt-2 text-zinc-400">
                    Submitted: {formatDate(selectedLead.created_at)}
                  </p>
                </div>

                <span className="rounded-full bg-yellow-400 px-4 py-2 text-sm font-black uppercase text-black">
                  {selectedLead.status || "new"}
                </span>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <Detail label="Name" value={selectedLead.name} />
                <Detail label="Organization" value={selectedLead.organization} />
                <Detail label="Email" value={selectedLead.email} />
                <Detail label="Phone" value={selectedLead.phone} />

                {selectedLead.lead_type === "school" && (
                  <>
                    <Detail label="Book Title" value={selectedLead.book_title} />
                    <Detail label="Quantity" value={selectedLead.quantity} />
                  </>
                )}

                {selectedLead.lead_type === "speaking" && (
                  <>
                    <Detail label="Event Type" value={selectedLead.event_type} />
                    <Detail label="Event Date" value={selectedLead.event_date} />
                  </>
                )}

                {selectedLead.lead_type === "contact" && (
                  <Detail label="Request Type" value={selectedLead.request_type} />
                )}
              </div>

              <div className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
                <p className="text-sm font-black uppercase tracking-wide text-red-400">
                  Message
                </p>
                <p className="mt-3 whitespace-pre-wrap leading-7 text-zinc-300">
                  {selectedLead.message || "No message provided."}
                </p>
              </div>

              <div className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
                <p className="text-sm font-black uppercase tracking-wide text-red-400">
                  Update Status
                </p>

                <div className="mt-4 flex flex-wrap gap-3">
                  {statusOptions.map((status) => (
                    <button
                      key={status}
                      onClick={() => updateLeadStatus(selectedLead, status)}
                      className="rounded-full border border-red-900/60 px-4 py-2 text-xs font-black uppercase text-zinc-300 hover:bg-red-700 hover:text-white"
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {selectedLead.email && (
                  <a
                    href={`mailto:${selectedLead.email}`}
                    className="rounded-full bg-red-700 px-5 py-3 text-sm font-black hover:bg-red-600"
                  >
                    Email Lead
                  </a>
                )}

                {selectedLead.phone && (
                  <a
                    href={`tel:${selectedLead.phone}`}
                    className="rounded-full border border-yellow-400 px-5 py-3 text-sm font-black text-yellow-400 hover:bg-yellow-400 hover:text-black"
                  >
                    Call Lead
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Detail({
  label,
  value,
}: {
  label: string;
  value?: string | null;
}) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
      <p className="text-xs font-black uppercase tracking-wide text-red-400">
        {label}
      </p>
      <p className="mt-2 break-words text-zinc-300">{value || "Not provided"}</p>
    </div>
  );
}
