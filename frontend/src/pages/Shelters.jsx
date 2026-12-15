import { useState } from "react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Input from "../components/ui/Input";
import { SHELTERS } from "../data/emergencyData";

export default function Shelters() {
  const [query, setQuery] = useState("");

  const filtered = SHELTERS.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.district.toLowerCase().includes(query.toLowerCase()) ||
      s.address.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="bg-slate-50 py-10 sm:py-14">
      <Container>
        <Badge tone="safe">Safe Zones Directory</Badge>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">
          Emergency Shelters &amp; Assembly Grounds
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Verified municipal assembly grounds and relief hubs across major
          districts.
        </p>

        <Card className="mt-6 max-w-md">
          <Input
            id="shelter-search"
            label="Filter by district or shelter name"
            placeholder="e.g. Kathmandu, Lalitpur, Pokhara..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </Card>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {filtered.map((shelter) => (
            <Card key={shelter.id}>
              <div className="flex items-center justify-between gap-2">
                <Badge tone={shelter.status === "Open" ? "safe" : "warning"}>
                  {shelter.status}
                </Badge>
                <span className="text-xs font-semibold text-slate-500">
                  Capacity: {shelter.capacity.toLocaleString()}
                </span>
              </div>
              <h2 className="mt-3 text-lg font-bold text-navy-900">
                {shelter.name}
              </h2>
              <p className="mt-1 text-xs font-medium text-slate-500">
                {shelter.district} &middot; {shelter.address}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {shelter.facilities.map((facility) => (
                  <Badge key={facility} tone="neutral">
                    {facility}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
