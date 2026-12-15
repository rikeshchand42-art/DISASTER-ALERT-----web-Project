export const SHELTERS = [
  {
    id: 1,
    name: "Tundikhel Open Assembly Ground",
    district: "Kathmandu",
    capacity: 5000,
    status: "Open",
    facilities: ["Medical Aid", "Drinking Water", "Solar Lighting"],
    address: "Ratna Park / Sahid Gate, Kathmandu",
  },
  {
    id: 2,
    name: "Pulchowk Engineering Campus Grounds",
    district: "Lalitpur",
    capacity: 2200,
    status: "Open",
    facilities: ["First Aid", "Water Tanker", "Sanitation"],
    address: "Pulchowk, Lalitpur",
  },
  {
    id: 3,
    name: "Bhaktapur Durbar Relief Hub",
    district: "Bhaktapur",
    capacity: 1500,
    status: "Standby",
    facilities: ["Food Rations", "Blankets", "Power Backup"],
    address: "Sallaghari, Bhaktapur",
  },
  {
    id: 4,
    name: "Pokhara Rangashala Evacuation Center",
    district: "Kaski",
    capacity: 3500,
    status: "Open",
    facilities: ["Medical Tent", "Drinking Water", "Helipad Access"],
    address: "Rambazar, Pokhara",
  },
  {
    id: 5,
    name: "Bharatpur Community Relief Hall",
    district: "Chitwan",
    capacity: 1200,
    status: "Open",
    facilities: ["Flood Boats", "First Aid", "Dry Rations"],
    address: "Bharatpur-10, Chitwan",
  },
];

export const EMERGENCY_CONTACTS = [
  {
    agency: "Nepal Police Emergency",
    number: "100",
    coverage: "Nationwide (24/7)",
    category: "Law & Rescue",
  },
  {
    agency: "Fire Brigade & Rescue",
    number: "101",
    coverage: "Nationwide (24/7)",
    category: "Fire Control",
  },
  {
    agency: "Emergency Ambulance Service",
    number: "102",
    coverage: "Nationwide (24/7)",
    category: "Medical",
  },
  {
    agency: "NDRRMA Disaster Helpline",
    number: "1149",
    coverage: "National Emergency Operations Center",
    category: "Disaster Management",
  },
  {
    agency: "Armed Police Force (APF) Rescue",
    number: "1114",
    coverage: "Flood, Landslide & Mountain Rescue",
    category: "Rapid Response",
  },
  {
    agency: "Nepal Red Cross Society",
    number: "+977-1-4270650",
    coverage: "Blood Bank & Relief Coordination",
    category: "Humanitarian Aid",
  },
];

export const PREPAREDNESS_GUIDES = [
  {
    id: "earthquake",
    title: "Earthquake Readiness",
    summary: "Immediate actions before, during, and after seismic shaking.",
    steps: [
      "Drop to your hands and knees, Cover your head and neck under sturdy furniture, and Hold On until shaking stops.",
      "Stay away from glass windows, tall bookcases, and exterior masonry walls.",
      "After shaking stops, evacuate to an open assembly ground and expect aftershocks.",
    ],
  },
  {
    id: "flood",
    title: "Flash Flood & Monsoon Safety",
    summary: "Protecting your household near river corridors and low-lying wards.",
    steps: [
      "Never walk, swim, or drive through moving floodwater.",
      "Disconnect main electrical breakers if water approaches ground-floor outlets.",
      "Keep waterproof bags ready with citizenship IDs, medicines, and dry food.",
    ],
  },
  {
    id: "landslide",
    title: "Landslide Warning Signs",
    summary: "Early indicators on hillside roads and terraced settlements.",
    steps: [
      "Watch for sudden muddy stream water, leaning trees, or fresh cracks in retaining walls.",
      "Avoid hillside highway travel during heavy overnight rainfall.",
      "Move perpendicular to the slide path toward stable higher ground.",
    ],
  },
];

export const GO_BAG_CHECKLIST = [
  "3-day supply of drinking water (3L per person/day) and non-perishable food",
  "First-aid kit, prescription medicines, and ORS packets",
  "Flashlight, spare batteries, power bank, and whistle",
  "Copies of IDs, emergency cash, and waterproof pouch",
  "Sturdy shoes, rain poncho, and thermal blanket",
];
