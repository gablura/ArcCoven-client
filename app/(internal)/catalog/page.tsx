"use client";

/**
 * Internal component catalog (Step 7) — every shared primitive in one
 * place, rendered live. Not linked from any navigation; open it directly
 * at /catalog when building or reviewing UI. If you add a component to
 * components/shared, add it here in the same change.
 */
import { useState } from "react";
import {
  StatusBadge,
  EmptyState,
  LoadMoreButton,
  FilterBar,
  SpendBar,
  LiveIndicator,
  ConfirmInline,
} from "@/components/shared";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="surface space-y-3 p-4">
      <h2 className="text-sm font-semibold text-foreground">{title}</h2>
      {children}
    </section>
  );
}

export default function CatalogPage() {
  const [chip, setChip] = useState("approved");
  const [search, setSearch] = useState("");
  return (
    <div className="mx-auto max-w-3xl space-y-6 p-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground">Component catalog</h1>
        <p className="mt-1 text-sm text-foreground-secondary">
          Internal reference for components/shared. Motion &amp; spacing rules: docs/motion-and-spacing.md.
        </p>
      </div>

      <Section title="Buttons (.btn)">
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn btn-primary h-10 px-4 text-xs">Primary</button>
          <button type="button" className="btn h-10 px-4 text-xs">Default</button>
          <button type="button" className="btn btn-ghost h-10 px-4 text-xs">Ghost</button>
          <button type="button" className="btn btn-danger h-10 px-4 text-xs">Danger</button>
          <button type="button" className="btn h-10 px-4 text-xs" disabled>Disabled</button>
        </div>
      </Section>

      <Section title="StatusBadge — decisions & statuses">
        <div className="flex flex-wrap gap-2">
          <StatusBadge decision="approved" />
          <StatusBadge decision="escalated" />
          <StatusBadge decision="blocked: exceeds daily cap" />
          <StatusBadge decision="rejected-after-escalation" />
          <StatusBadge status="approved" />
          <StatusBadge status="neutral" />
        </div>
      </Section>

      <Section title="SpendBar">
        <div className="space-y-2">
          <SpendBar spent={BigInt(25_000_000)} cap={BigInt(100_000_000)} />
          <SpendBar spent={BigInt(65_000_000)} cap={BigInt(100_000_000)} />
          <SpendBar spent={BigInt(95_000_000)} cap={BigInt(100_000_000)} />
        </div>
      </Section>

      <Section title="FilterBar with chips (aria-pressed toggles)">
        <FilterBar
          searchPlaceholder="Filter…"
          searchValue={search}
          onSearchChange={setSearch}
          chips={[
            { key: "approved", label: "Approved", selected: chip === "approved", onClick: () => setChip("approved") },
            { key: "blocked", label: "Blocked", selected: chip === "blocked", onClick: () => setChip("blocked") },
          ]}
        />
      </Section>

      <Section title="EmptyState & LoadMoreButton">
        <EmptyState message="Nothing here yet." />
        <LoadMoreButton onClick={() => {}} hasMore />
      </Section>

      <Section title="ConfirmInline (two-tap destructive confirm)">
        <ConfirmInline onConfirm={() => {}}>
          {({ confirming, onClick }) => (
            <button type="button" onClick={onClick} className={`btn h-10 px-4 text-xs ${confirming ? "btn-danger" : "btn-ghost"}`}>
              {confirming ? "Tap again to confirm" : "Delete something"}
            </button>
          )}
        </ConfirmInline>
      </Section>

      <Section title="LiveIndicator">
        <LiveIndicator connected />
      </Section>
    </div>
  );
}
