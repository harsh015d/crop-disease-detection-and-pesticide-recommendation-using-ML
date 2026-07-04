
import { CropType, DiseaseInfo, Pesticide, GrowthStage } from './types';

export const CROP_DISEASES: Record<CropType, string[]> = {
  pomegranate: [
    "Anthracnose", "Bacterial Blight", "Cercospora Leaf Spot", "Alternaria Fruit Spot", 
    "Heart Rot", "Sunscald", "Fruit Borer", "Mealybugs", "Aphids", "Whitefly", 
    "Root Knot Nematode", "Fusarium Wilt"
  ],
  tomato: [
    "Early Blight", "Late Blight", "Septoria Leaf Spot", "Bacterial Wilt", 
    "Fusarium Wilt", "Verticillium Wilt", "Tomato Yellow Leaf Curl Virus", 
    "Blossom End Rot", "Anthracnose", "Gray Mold", "Powdery Mildew", "Spider Mites"
  ],
  grapes: [
    "Downy Mildew", "Powdery Mildew", "Anthracnose", "Black Rot", "Botrytis Bunch Rot",
    "Bacterial Canker", "Grapevine Fanleaf Virus", "Mealybugs", "Thrips", "Jassids",
    "Spider Mites", "Flea Beetle"
  ],
  chilli: [
    "Damping Off", "Dieback & Fruit Rot", "Anthracnose", "Cercospora Leaf Spot",
    "Powdery Mildew", "Mosaic Virus", "Leaf Curl Virus", "Bacterial Wilt",
    "Aphids", "Thrips", "Yellow Mites", "Fruit Borer"
  ],
  cotton: [
    "Fusarium Wilt", "Verticillium Wilt", "Alternaria Leaf Spot", "Anthracnose",
    "Boll Rot", "Bacterial Blight", "Cotton Leaf Curl Virus", "Root Rot",
    "Aphids", "Jassids", "Whitefly", "Bollworm"
  ],
  rice: [
    "Rice Blast", "Bacterial Leaf Blight", "Sheath Blight", "Brown Spot",
    "Stem Rot", "False Smut", "Tungro Virus", "Yellow Stem Borer",
    "Gall Midge", "Leaf Folder", "Brown Plant Hopper", "Swarming Caterpillar"
  ],
  wheat: [
    "Black Rust", "Brown Rust", "Yellow Rust", "Loose Smut",
    "Powdery Mildew", "Karnal Bunt", "Flag Smut", "Head Blight",
    "Leaf Blight", "Root Rot", "Foot Rot", "Ear Cockle"
  ],
  potato: [
    "Early Blight", "Late Blight", "Black Scurf", "Common Scab",
    "Potato Virus Y", "Leaf Roll Virus", "Bacterial Wilt", "Soft Rot",
    "Aphids", "Whiteflies", "Leafhoppers", "Tuber Moth"
  ]
};

export const PESTICIDES: Pesticide[] = [
  {
    id: "p1",
    name: "Neem Oil Extract",
    target: "Aphids, Mealybugs, Whiteflies, Mites",
    dosage: "5ml per liter of water",
    description: "A natural organic pesticide that disrupts the life cycle of many insects.",
    safety: "Non-toxic to humans; avoid spraying during direct sunlight.",
    timing: "Early morning or late evening when pests are active and sun is low.",
    purpose: "To control soft-bodied insects and prevent fungal growth without using harsh chemicals.",
    method: "Spray thoroughly on both upper and lower leaf surfaces until dripping.",
    compatibleCrops: ["Tomato", "Pomegranate", "Grapes", "Chilli", "Rose", "Cotton", "Potato"],
    category: "Organic",
    company: "NatureCare Bio"
  },
  {
    id: "p2",
    name: "Copper Oxychloride",
    target: "Blight, Anthracnose, Leaf Spot, Downy Mildew",
    dosage: "2.5g to 3g per liter of water",
    description: "Broad-spectrum inorganic fungicide effective against most bacterial and fungal diseases.",
    safety: "Wear gloves and mask; toxic to fish. Do not apply more than twice a month.",
    timing: "Apply at the first sign of disease or as a preventative measure during high humidity.",
    purpose: "Provides a protective barrier on plant surfaces to prevent spore germination.",
    method: "Mix with water and apply as a fine mist. Ensure full coverage of the foliage.",
    compatibleCrops: ["Tomato", "Grapes", "Potato", "Pomegranate", "Citrus", "Chilli", "Cotton", "Rice", "Wheat"],
    category: "Fungicide",
    company: "CropShield International"
  },
  {
    id: "p3",
    name: "Mancozeb 75% WP",
    target: "Early & Late Blight, Rust, Leaf Spot",
    dosage: "2.5g per liter of water",
    description: "A contact fungicide that provides broad-spectrum control of many fungal diseases.",
    safety: "Observe pre-harvest interval of 14 days. Avoid inhalation.",
    timing: "Apply when humidity is high (above 80%) or after light rain.",
    purpose: "Prevents fungal cells from producing energy, effectively killing them on contact.",
    method: "Apply every 7-10 days during the peak disease season.",
    compatibleCrops: ["Tomato", "Wheat", "Maize", "Pomegranate", "Banana", "Grapes", "Chilli", "Potato", "Cotton"],
    category: "Chemical",
    company: "GreenEarth Chemicals"
  },
  {
    id: "p4",
    name: "Imidacloprid 17.8% SL",
    target: "Stem Borers, Sucking Pests, Jassids",
    dosage: "0.5ml to 1ml per liter",
    description: "Systemic insecticide that is absorbed by the plant and protects from within.",
    safety: "Highly toxic to bees; apply strictly in the evening after bee activity stops.",
    timing: "Apply at vegetative stage or when pest infestation crosses 5-10% threshold.",
    purpose: "To provide long-lasting protection against pests that hide inside stems or under leaves.",
    method: "Drench the soil or spray the foliage. Systemic action will carry it through the plant.",
    compatibleCrops: ["Tomato", "Cotton", "Rice", "Pomegranate", "Sunflower", "Grapes", "Chilli", "Wheat"],
    category: "Insecticide",
    company: "AgriTech Solutions"
  },
  {
    id: "p5",
    name: "Spinosad",
    target: "Fruit Borer, Thrips, Leaf Miners",
    dosage: "0.75ml per liter of water",
    description: "Derived from a naturally occurring soil bacterium. Effective against chewing pests.",
    safety: "Relatively safe for beneficial insects like ladybugs once dry.",
    timing: "Evening application preferred. Use when young larvae are first observed.",
    purpose: "Specifically targets the nervous system of caterpillars and thrips.",
    method: "Target the flower clusters and developing fruit where borers usually strike.",
    compatibleCrops: ["Pomegranate", "Tomato", "Brinjal", "Cabbage", "Chilli", "Grapes", "Cotton"],
    category: "Bio-pesticide",
    company: "BioGuard Systems"
  },
  {
    id: "p6",
    name: "Chlorpyrifos 20% EC",
    target: "Termites, Root Grubs, Stem Borer",
    dosage: "2-3 ml per liter of water",
    description: "Organophosphate insecticide for controlling soil-borne and foliar pests.",
    safety: "Extremely toxic; use PPE. 30-day PHI.",
    timing: "Best used during soil preparation or early infestation.",
    purpose: "Provides a lethal contact and stomach action against resilient soil insects.",
    method: "Soil drenching or thorough foliar spray.",
    compatibleCrops: ["Wheat", "Rice", "Cotton", "Pomegranate", "Potato"],
    category: "Chemical",
    company: "Standard Agro"
  },
  {
    id: "p7",
    name: "Carbendazim 50% WP",
    target: "Blast, Sheath Blight, Powdery Mildew",
    dosage: "2g per liter of water",
    description: "Systemic fungicide with protective and curative action.",
    safety: "Moderate toxicity. Wear protective clothing.",
    timing: "Spray at first sign of spots on leaves.",
    purpose: "Inhibits the development of germ tubes and the growth of mycelia.",
    method: "Foliar spray and seed treatment.",
    compatibleCrops: ["Rice", "Wheat", "Chilli", "Grapes", "Tomato"],
    category: "Fungicide",
    company: "BioGuard Systems"
  },
  {
    id: "p8",
    name: "Fipronil 5% SC",
    target: "Stem Borer, Leaf Folder, Green Leaf Hopper",
    dosage: "1-1.5 ml per liter of water",
    description: "Phenylpyrazole insecticide for broad-spectrum pest control.",
    safety: "Toxic to aquatic life; keep away from water bodies.",
    timing: "Early vegetative phase when insects appear.",
    purpose: "Disrupts the central nervous system of insects through GABA-gated chloride channels.",
    method: "Foliar spray.",
    compatibleCrops: ["Rice", "Cotton", "Chilli", "Tomato", "Potato"],
    category: "Chemical",
    company: "AgriTech Solutions"
  },
  {
    id: "p9",
    name: "Acephate 75% SP",
    target: "Jassids, Aphids, Whitefly, Bollworms",
    dosage: "1.5g per liter of water",
    description: "Organophosphate insecticide with systemic and contact action.",
    safety: "Avoid contact with skin and eyes.",
    timing: "Spray during heavy infestation of sucking pests.",
    purpose: "Rapid knockdown of hidden pests through systemic movement in the plant.",
    method: "Mist spray.",
    compatibleCrops: ["Cotton", "Chilli", "Potato", "Tomato"],
    category: "Chemical",
    company: "GreenEarth Chemicals"
  }
  
];

export const GROWTH_GUIDE: Record<CropType, GrowthStage[]> = {
  pomegranate: [
    { 
      stage: "Nursery & Sapling Care", 
      description: "Initial stage where cuttings or air layers are established in nursery bags.", 
      care: "Maintain 70% humidity. Use sterile soil mix. Apply partial shade.", 
      duration: "Month 1-3",
      insects: ["Aphids", "Mealybugs", "Thrips"],
      pesticides: ["Neem Oil Extract", "Imidacloprid 17.8% SL"]
    },
    { 
      stage: "Field Planting & Rooting", 
      description: "Transferring saplings to the main field pits (2x2x2 ft).", 
      care: "Mix 10kg FYM with 500g Single Super Phosphate. Water deeply. Stake immediately.", 
      duration: "Month 4-5",
      insects: ["Termites", "Root Grubs"],
      pesticides: ["Chlorpyrifos 20% EC", "Metarhizium anisopliae"]
    },
    { 
      stage: "Juvenile Vegetative Growth", 
      description: "Structural development phase focusing on canopy architecture.", 
      care: "Prune water suckers. Support primary branches. Apply Urea and MOP.", 
      duration: "Month 6-12",
      insects: ["Stem Borer", "Shoot Borer"],
      pesticides: ["Chlorantraniliprole 18.5% SC", "Dimethoate 30% EC"]
    },
    { 
      stage: "Flower Induction (Bahar)", 
      description: "Triggering flowering through water stress management.", 
      care: "Withhold water for 30-40 days. Apply root treatment. Manure application.", 
      duration: "Month 14-16",
      insects: ["Thrips", "Flower Borers"],
      pesticides: ["Spinosad", "Acetamiprid 20% SP"]
    },
    { 
      stage: "Ripening & Harvest", 
      description: "Fruit reaches 300g-500g with metallic sound on tapping.", 
      care: "Gradual reduction in water. Harvest with sharp shears. Grade by weight and color immediately.", 
      duration: "Final Stage",
      insects: ["Storage Pests", "Ants"],
      pesticides: ["None recommended within 15 days of harvest (Organic only)"]
    }
  ],
  tomato: [
    { 
      stage: "Nursery Germination", 
      description: "Seeds sown in pro-trays with coco-peat.", 
      care: "Ensure 25-30°C temperature. Use pro-trays for better root balls. Apply fungicide drench.", 
      duration: "Week 1-2",
      insects: ["Whiteflies (Vectors)", "Thrips"],
      pesticides: ["Carbendazim 50% WP", "Acetamiprid 20% SP"]
    },
    { 
      stage: "Transplanting & Setup", 
      description: "Placing seedlings into the main field on raised beds.", 
      care: "Evening transplanting. Add basal dose of DAP. Install mulching and drip lines.", 
      duration: "Week 4",
      insects: ["Cutworms", "Cricket Pests"],
      pesticides: ["Chlorpyrifos 20% EC (Soil)", "Fipronil 5% SC"]
    },
    { 
      stage: "Flowering & Fruit Set", 
      description: "Plants start producing yellow flowers followed by green berries.", 
      care: "Apply Boron for fruit quality. Stake the plants firmly. Prune side suckers.", 
      duration: "Week 6-10",
      insects: ["Fruit Borer", "Aphids"],
      pesticides: ["Spinosad", "Imidacloprid"]
    },
    { 
      stage: "Harvest Cycles", 
      description: "Periodic picking of ripe red fruits.", 
      care: "Harvest early morning. Pick 'breaker' stage for distance shipping. Cool the fruit quickly.", 
      duration: "Ongoing",
      insects: ["Fruit Flies"],
      pesticides: ["Malathion 50% EC (Observe strict PHI)"]
    }
  ],
  grapes: [
    { 
      stage: "Pruning & Dormancy", 
      description: "Annual pruning to remove old wood and select fruitful canes.", 
      care: "Apply Bordeaux paste on cut ends. Clean the vineyard of old leaves.", 
      duration: "Week 1-2",
      insects: ["Flea Beetle", "Scales"],
      pesticides: ["Copper Oxychloride", "Dimethoate 30% EC"]
    },
    { 
      stage: "Bud Break", 
      description: "New green shoots emerge from pruned buds.", 
      care: "Regular irrigation starts. Watch for early thrips. Apply first dose of Nitrogen.", 
      duration: "Week 3-4",
      insects: ["Thrips", "Jassids"],
      pesticides: ["Imidacloprid 17.8% SL", "Neem Oil"]
    },
    { 
      stage: "Bloom & Fruit Set", 
      description: "Flowers open and tiny berries begin to form.", 
      care: "Thin the clusters for better berry size. Apply Gibberellic Acid if required.", 
      duration: "Week 8-10",
      insects: ["Thrips", "Mealybugs"],
      pesticides: ["Spinosad", "Buprofezin 25% SC"]
    },
    { 
      stage: "Veraison to Harvest", 
      description: "Berries change color and accumulate sugars.", 
      care: "Reduce Nitrogen, increase Potash. Protect clusters from birds and sunscald.", 
      duration: "Week 15-20",
      insects: ["Fruit Fly", "Wasp"],
      pesticides: ["Malathion 50% EC", "Organic repellents"]
    }
  ],
  chilli: [
    { 
      stage: "Nursery Management", 
      description: "High quality seeds sown in raised beds or trays.", 
      care: "Protect from heavy rain. Use nylon mesh to prevent whitefly entry.", 
      duration: "Day 1-35",
      insects: ["Whitefly", "Aphids"],
      pesticides: ["Acetamiprid 20% SP", "Trichoderma viride"]
    },
    { 
      stage: "Main Field Growth", 
      description: "Establishment of seedlings and rapid canopy development.", 
      care: "Pinch the main shoot to encourage lateral branching. Weed regularly.", 
      duration: "Day 40-70",
      insects: ["Thrips", "Mites", "Leaf Miner"],
      pesticides: ["Fipronil 5% SC", "Abamectin 1.8% EC"]
    },
    { 
      stage: "Flowering & Fruiting", 
      description: "Profuse flowering and development of green chillies.", 
      care: "Maintain consistent moisture. Avoid excess water during peak flowering.", 
      duration: "Day 75-120",
      insects: ["Fruit Borer", "Thrips"],
      pesticides: ["Chlorantraniliprole 18.5% SC", "Spinosad"]
    },
    { 
      stage: "Harvesting & Drying", 
      description: "Picking green or red chillies based on market demand.", 
      care: "Harvest at 7-10 day intervals. For dry chillies, ensure uniform sun drying.", 
      duration: "Ongoing",
      insects: ["Storage Weevil"],
      pesticides: ["None near harvest"]
    }
  ],
  cotton: [
    { 
      stage: "Sowing & Seedling", 
      description: "Initial growth after sowing cotton seeds.", 
      care: "Ensure proper spacing (90x60 cm). Thin out weak seedlings. Maintain moisture.", 
      duration: "Day 1-30",
      insects: ["Aphids", "Jassids", "Thrips"],
      pesticides: ["Imidacloprid 17.8% SL", "Neem Oil"]
    },
    { 
      stage: "Square Formation", 
      description: "Appearance of small floral buds called squares.", 
      care: "Apply first top dressing of Nitrogen. Watch for bollworm squares.", 
      duration: "Day 35-60",
      insects: ["Spotted Bollworm", "Whitefly"],
      pesticides: ["Acephate 75% SP", "Yellow Sticky Traps"]
    },
    { 
      stage: "Flowering", 
      description: "Creamy white flowers turn pink after pollination.", 
      care: "Foliar spray of Potassium Nitrate. Avoid water stress.", 
      duration: "Day 60-80",
      insects: ["Bollworms", "Whitefly"],
      pesticides: ["Spinosad", "Diafenthiuron 50% WP"]
    },
    { 
      stage: "Boll Development", 
      description: "Growth and maturation of cotton bolls.", 
      care: "Regular irrigation to prevent boll shedding. Apply Potash for fiber quality.", 
      duration: "Day 80-120",
      insects: ["Pink Bollworm", "American Bollworm"],
      pesticides: ["Chlorantraniliprole 18.5% SC", "Spinosad"]
    }
  ],
  rice: [
    { 
      stage: "Nursery Bed", 
      description: "Raising seedlings in puddled or dry beds.", 
      care: "Maintain 2cm water level. Apply Zinc Sulphate if yellowing occurs.", 
      duration: "Day 1-25",
      insects: ["Rice Hispa", "Thrips"],
      pesticides: ["Carbofuran 3G", "Neem Oil"]
    },
    { 
      stage: "Transplanting", 
      description: "Moving seedlings to the main puddled field.", 
      care: "Transplant at 2-3cm depth. Maintain thin layer of water. Basal DAP application.", 
      duration: "Day 30",
      insects: ["Stem Borer"],
      pesticides: ["Chlorantraniliprole 0.4% G"]
    },
    { 
      stage: "Tillering", 
      description: "Development of tillers and initiation of panicles.", 
      care: "Alternate wetting and drying. Top dress with Urea. Keep field weed-free.", 
      duration: "Day 40-70",
      insects: ["Brown Plant Hopper", "Leaf Folder"],
      pesticides: ["Pymetrozine 50% WG", "Fipronil 5% SC"]
    },
    { 
      stage: "Panicle Initiation", 
      description: "Transition to reproductive phase where heads develop.", 
      care: "Keep standing water. Foliar spray of Fungicide for Blast prevention.", 
      duration: "Day 75-95",
      insects: ["Stem Borer", "Rice Bug"],
      pesticides: ["Carbendazim 50% WP", "Malathion 50% EC"]
    }
  ],
  wheat: [
    { 
      stage: "Sowing & CRI", 
      description: "Seed emergence and Crown Root Initiation (CRI).", 
      care: "CRI is the most critical irrigation stage. Apply basal NPK.", 
      duration: "Day 1-21",
      insects: ["Termites", "Aphids"],
      pesticides: ["Chlorpyrifos 20% EC", "Thiamethoxam 25% WG"]
    },
    { 
      stage: "Tillering & Jointing", 
      description: "Maximum production of tillers and stem elongation.", 
      care: "Second irrigation. Top dress with Urea. Monitor for rust spots.", 
      duration: "Day 25-60",
      insects: ["Armyworm", "Aphids"],
      pesticides: ["Propiconazole 25% EC (for Rust)", "Dimethoate 30% EC"]
    },
    { 
      stage: "Heading & Flowering", 
      description: "Emergence of heads and grain filling.", 
      care: "Maintain soil moisture. Avoid heavy winds/lodging. Final Potash spray.", 
      duration: "Day 70-100",
      insects: ["Wheat Midge"],
      pesticides: ["Organic sprays only"]
    },
    { 
      stage: "Milk & Dough Stage", 
      description: "Grains are filled with milky sap which hardens into starch.", 
      care: "Protect from high heat winds. Maintain slight moisture until dough stage.", 
      duration: "Day 100-125",
      insects: ["Aphids"],
      pesticides: ["None"]
    }
  ],
  potato: [
    { 
      stage: "Sprouting & Planting", 
      description: "Planting of seed tubers and emergence.", 
      care: "Select certified seeds. Maintain soil ridging. Ensure loose well-drained soil.", 
      duration: "Day 1-20",
      insects: ["Cutworms", "Aphids"],
      pesticides: ["Soil drenching with Chlorpyrifos", "Imidacloprid"]
    },
    { 
      stage: "Vegetative & Tuber Init.", 
      description: "Leaf development and start of tuber formation.", 
      care: "Earthing up is crucial. Apply balanced fertilization. Watch for blights.", 
      duration: "Day 30-50",
      insects: ["Leafhoppers", "Potato Beetle"],
      pesticides: ["Mancozeb 75% WP", "Cypermethrin 10% EC"]
    },
    { 
      stage: "Tuber Bulking", 
      description: "Rapid expansion of tubers and vine senescence.", 
      care: "Consistent moisture. Stop watering 15 days before harvest. Haulm cutting.", 
      duration: "Day 60-90",
      insects: ["Potato Tuber Moth"],
      pesticides: ["Proper storage management"]
    },
    { 
      stage: "Maturation", 
      description: "Skins toughen and tubers ready for digging.", 
      care: "Ensure no sunlight hits exposed tubers. Cure for 10 days post harvest.", 
      duration: "Day 90-110",
      insects: ["Rodents"],
      pesticides: ["Zinc Phosphide (if needed)"]
    }
  ]
};
