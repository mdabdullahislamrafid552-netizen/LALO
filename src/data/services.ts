export const packages = [
  {
    id: "basic",
    name: "Basic Detail",
    description: "A quick refresh for well-maintained vehicles.",
    prices: [
      { type: "2 Door Coupes / Single Cabs", price: "$60" },
      { type: "Full Size Cars / Small SUVs", price: "$75" },
      { type: "Trucks", price: "$100" },
      { type: "XL SUVs / Trucks", price: "$125" },
    ],
    interior: [
      "Full interior wipe down (all surfaces - plastics - windows)",
      "Quick vacuum (carpet - seats - mats)"
    ],
    exterior: [
      "Wash and wax (2 bucket method)",
      "Tires & rims cleaned (soap and water)",
      "Tire shine"
    ]
  },
  {
    id: "basics-deluxe",
    name: "Basics Deluxe Detail",
    description: "Enhanced cleaning with stain removal and steam cleaning.",
    prices: [
      { type: "2 Door Coupes / Singles Cabs", price: "$100" },
      { type: "Full Size Cars / Small SUVs", price: "$130" },
      { type: "Trucks", price: "$165" },
      { type: "XL SUVs / Trucks", price: "$190" },
    ],
    interior: [
      "Thorough wipe down of interior (all surfaces - plastic - windows)",
      "Steam clean everything (disinfect)",
      "Thorough vacuum (carpets - seats - mats)",
      "Full stain removal",
      "Shampooing (carpets - seats - floor mats)",
      "Add shine or mat finish (floor mats - weather mats)"
    ],
    exterior: [
      "Wash and wax (2 bucket method)",
      "Rim/tire cleaning",
      "Tire shine"
    ]
  },
  {
    id: "deluxe",
    name: "Deluxe Detail",
    description: "Comprehensive care with deeper cleaning and protection.",
    prices: [
      { type: "2 Doors Coupes / Singles Cabs", price: "$95" },
      { type: "Full Size Cars / Small SUVs", price: "$125" },
      { type: "Trucks", price: "$155" },
      { type: "XL SUVs / Trucks", price: "$175" },
    ],
    interior: [
      "A more thorough wipe down of the interior",
      "A deep vacuum (carpets - seats - floor mats)",
      "Add shine or mat finish",
      "Steam clean everything (disinfect)",
      "Stain removal (if needed in certain spots)",
      "Pet hair removal"
    ],
    exterior: [
      "Thorough exterior wash (2 bucket method)",
      "Wheels cleaned (tire & rim spray)",
      "Tire shine",
      "Wheel well cleaned",
      "Add a detailing spray"
    ]
  },
  {
    id: "full-deluxe",
    name: "Full Deluxe Detail",
    description: "The ultimate reset for your vehicle, inside and out.",
    prices: [
      { type: "2 Door Coupes / Singles Cabs", price: "$150" },
      { type: "Full Size Cars / Small SUVs", price: "$200" },
      { type: "Trucks", price: "$250" },
      { type: "XL SUVs / Trucks", price: "$300" },
    ],
    interior: [
      "Thorough wipe down of interior",
      "A Deep thorough vacuum",
      "Pet hair removal",
      "Steam clean everything (disinfect)",
      "Full stain removal",
      "Shampooing",
      "Add leather protector (if applicable)",
      "Add shine or mat finish",
      "Add smell removal spray (bio bomb if needed)"
    ],
    exterior: [
      "Thorough exterior wash",
      "Strip shampoo / Clay bar / Iron remover",
      "Add a wax or paint sealant on paint",
      "Deep clean wheels & clean wheel well",
      "Engine bay detail",
      "Add shine or restore (all plastics)"
    ]
  },
  {
    id: "food-truck",
    name: "Foodtruck & Trailer Deluxe Detail",
    description: "Specialized exterior cleaning for food trucks and trailers.",
    prices: [
      { type: "Food Trucks", price: "$100" },
      { type: "Exhaust Fan", price: "$80" },
    ],
    interior: [],
    exterior: [
      "Exterior wash of the trailer",
      "Add sealant to exterior",
      "Rims cleaned (tire shine)",
      "Optional: Exhaust fan cleaning"
    ],
    note: "**We only do clean and detail the exterior**"
  }
];

export const addOns = [
  { name: "Engine Bay Detail", price: "$65" },
  { name: "Headlight Restoration", price: "$50 for both" },
  { name: "Plastic and Trim Restoration", price: "$40 - $75" },
  { name: "Ceramic Coating", price: "$250 - $700" },
  { name: "Fabric Guard", price: "$40 - $50" },
  { name: "Interior Dressing (add shine)", price: "$45" },
  { name: "Bio Bombs (smell removers)", price: "$75" }
];
