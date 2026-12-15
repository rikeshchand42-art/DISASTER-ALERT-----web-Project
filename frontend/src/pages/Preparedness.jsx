import { useState } from "react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import {
  GO_BAG_CHECKLIST,
  PREPAREDNESS_GUIDES,
} from "../data/emergencyData";

export default function Preparedness() {
  const [checked, setChecked] = useState({});

  function toggleItem(item) {
    setChecked((prev) => ({ ...prev, [item]: !prev[item] }));
  }

  const completedCount = Object.values(checked).filter(Boolean).length;

  return (
    <section className="bg-slate-50 py-10 sm:py-14">
      <Container>
        <Badge tone="warning">Community Readiness</Badge>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">
          Disaster Preparedness Guides
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Practical hazard protocols and an interactive household go-bag
          checklist.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {PREPAREDNESS_GUIDES.map((guide) => (
            <Card key={guide.id}>
              <h2 className="text-lg font-bold text-navy-900">{guide.title}</h2>
              <p className="mt-1 text-xs text-slate-500">{guide.summary}</p>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                {guide.steps.map((step) => (
                  <li key={step} className="flex gap-2">
                    <span className="font-bold text-alert-600">&bull;</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <Card className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-navy-900">
                72-Hour Emergency Go-Bag Checklist
              </h2>
              <p className="text-xs text-slate-500">
                Track essential supplies for your household.
              </p>
            </div>
            <Badge tone={completedCount === GO_BAG_CHECKLIST.length ? "safe" : "neutral"}>
              {completedCount} / {GO_BAG_CHECKLIST.length} Ready
            </Badge>
          </div>

          <div className="mt-4 space-y-2.5">
            {GO_BAG_CHECKLIST.map((item) => (
              <label
                key={item}
                className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 hover:bg-slate-100"
              >
                <input
                  type="checkbox"
                  checked={Boolean(checked[item])}
                  onChange={() => toggleItem(item)}
                  className="h-4 w-4 rounded accent-alert-600"
                />
                <span className={checked[item] ? "line-through text-slate-400" : ""}>
                  {item}
                </span>
              </label>
            ))}
          </div>
        </Card>
      </Container>
    </section>
  );
}
