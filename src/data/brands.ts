export interface Brand {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  fullDescription: string; // Added for detailed page
  image: string; 
  benefits: string[];
  isFeatured?: boolean;
  video?: string; // YouTube Video ID
}

export const brands: Brand[] = [
  {
    id: "nutrilite",
    name: "Nutrilite",
    slug: "nutrilite",
    tagline: "Plant-based nutrients for optimal health.",
    description:
      "The only global vitamin and dietary supplement brand to grow, harvest, and process plants on their own certified organic farms.",
    fullDescription:
      "Nutrilite is a pioneer in plant-based nutrition, believing that the best supplements start with the best ingredients. Unlike many other manufacturers, Nutrilite controls the entire process from seed to supplement. They own and operate nearly 6,000 acres of certified organic farmland in the US, Mexico, and Brazil. This allows them to ensure the purity, safety, and potency of every tablet. Their agricultural experts focus on sustainable farming practices that enrich the soil, resulting in nutrient-rich plants.",
    image: "/images/brands/nutrilite-placeholder.jpg",
    benefits: [
      "Traceable ingredients from seed to supplement",
      "Certified organic farms (Amway owns nearly 6,000 acres)",
      "Rigorous quality and safety testing (over 500,000 checks per year)",
      "Plant-forward formulas rich in phytonutrients",
    ],
    isFeatured: true,
    video: "dQw4w9WgXcQ", // Placeholder Video ID
  },
  {
    id: "artistry",
    name: "Artistry",
    slug: "artistry",
    tagline: "Healthy beauty powered by skin science.",
    description:
      "Artistry fuses advanced skin science with plant-based nutrition to create personalized beauty solutions.",
    fullDescription:
      "Artistry pushes the boundaries of beauty with products that are infused with nature and perfected by science. Leveraging the plant-based expertise of Nutrilite, Artistry products contain potent phytonutrients that nourish the skin. Whether you are looking for anti-aging solutions, hydration, or everyday essentials, Artistry offers a personalized approach to healthy-looking beauty that is clean, traceable, and effective.",
    image: "/images/brands/artistry-placeholder.jpg",
    benefits: [
      "Clean beauty standards (no parabens, phthalates, etc.)",
      "Phyto-force ingredients sourced from Nutrilite farms",
      "Personalized solutions for all skin types and concerns",
      "Dermatologist and allergy tested",
    ],
    isFeatured: true,
    video: "dQw4w9WgXcQ",
  },
  {
    id: "xs",
    name: "XS",
    slug: "xs",
    tagline: "Fuel your adventure.",
    description:
      "Performance nutrition and energy drinks designed for the active lifestyle.",
    fullDescription:
      "XS Energy and Sports Nutrition is all about fueling your active life. Whether you're hitting the gym, the trails, or just a busy workday, XS provides the energy and recovery support you need. Their energy drinks are famous for being sugar-free and packed with B-vitamins, delivering a blast of energy without the sugar crash. The sports nutrition line offers protein powders, amino acids, and pre-workout supplements to help you maximize your performance.",
    image: "/images/brands/xs-placeholder.jpg",
    benefits: [
      "Sugar-free energy drinks with B-vitamins",
      "Comprehensive sports nutrition (Pre, Intra, Post workout)",
      "Great taste without empty calories",
      "Designed for performance and recovery",
    ],
    isFeatured: true,
    video: "dQw4w9WgXcQ",
  },
  {
    id: "gh",
    name: "G&H",
    slug: "g-and-h",
    tagline: "Nature-inspired body care.",
    description:
      "Gentle, plant-based body care for the whole family. Sustainably sourced ingredients that nourish and protect your skin.",
    fullDescription:
      "G&H (Gentle & Healthy) body care products are inspired by nature and designed for the whole family. Using plant-based ingredients like Aloe, Grape Seed Extract, and Green Tea, G&H formulas are gentle yet effective. They are biodegradable, sulfate-free, and dermatologically tested, making them safe for sensitive skin and better for the planet.",
    image: "/images/brands/gh-placeholder.jpg",
    benefits: ["Plant-based goodness", "Biodegradable formulas", "Dermatologist tested", "Sulfate-free"],
  },
  {
    id: "satinique",
    name: "Satinique",
    slug: "satinique",
    tagline: "Unleash the power of hair.",
    description:
      "Premium hair care infused with patented Enerjuve™ complex to restore hair to its healthy-looking best.",
    fullDescription:
      "Satinique represents a revolution in hair care. At the core of the brand is the patented ENERJUVE™ Complex, a positively charged complex of strengthening lipids, reinforcing creatine, and smoothing 18-MEA. This technology works to correct the negative charge found in damaged hair, penetrating the core to repair and revitalize from the inside out. From color repair to volume and hydration, Satinique has a system for every hair need.",
    image: "/images/brands/satinique-placeholder.jpg",
    benefits: ["Patented Enerjuve™ complex repairs hair", "Botanical blends and nutrients", "Salon-quality results at home"],
  },
  {
    id: "glister",
    name: "Glister",
    slug: "glister",
    tagline: "Total oral health protection.",
    description:
      "Scientifically designed oral care products for a brighter, healthier smile. Trusted by families for generations.",
    fullDescription:
      "Glister oral care products are scientifically designed to provide proactive protection for your teeth and gums. The Glister system supports a healthy oral microbiome, which is essential for overall wellness. With Reminact™ technology in the toothpaste to help redeposit essential minerals onto the enamel, Glister ensures your smile stays bright, clean, and healthy.",
    image: "/images/brands/glister-placeholder.jpg",
    benefits: ["Reminact™ technology strengthens enamel", "Balances oral microbiome", "Fresh breath confidence", "Clinically proven effectiveness"],
  },
  {
    id: "espring",
    name: "eSpring",
    slug: "espring",
    tagline: "Clean water, pure life.",
    description:
      "The world's number one selling brand of home water treatment systems. Powerful purification for cleaner, safer, better-tasting water.",
    fullDescription:
      "eSpring is the world's number one selling brand of home water treatment systems. It combines UV-C LED technology with a patented carbon-block filter to effectively reduce more than 160 contaminants, including microplastics and pharmaceuticals, while destroying 99.99% of waterborne disease-causing bacteria and viruses. It retains beneficial minerals like calcium and magnesium, giving you water that is not only safe but also great-tasting.",
    image: "/images/brands/espring-placeholder.jpg",
    benefits: ["Reduces 160+ contaminants", "Destroys 99.99% of bacteria/viruses", "Retains beneficial minerals", "UV-C LED technology (instant on)"],
    video: "dQw4w9WgXcQ",
  },
  {
    id: "atmosphere",
    name: "Atmosphere",
    slug: "atmosphere",
    tagline: "Breathe better, live better.",
    description:
      "Best-in-class air treatment systems that remove allergens, particles, and odors from the air you breathe at home.",
    fullDescription:
      "Atmosphere air treatment systems are designed to provide the cleanest air possible for your home. The Atmosphere Sky™ uses a 3-stage filtration system to effectively remove over 300 contaminants from the air, including allergens, bacteria, mold spores, and viruses. It removes 99.99% of airborne particles as small as 0.0024 microns—that is 30,000 times smaller than a human hair.",
    image: "/images/brands/atmosphere-placeholder.jpg",
    benefits: ["HEPA filtration removes 99.99% of particles", "Filters particles down to 0.0024 microns", "Removes over 300 contaminants", "Connected smart app experience"],
    video: "dQw4w9WgXcQ",
  },
  {
    id: "amway-home",
    name: "Amway Home",
    slug: "amway-home",
    tagline: "Powerful clean, safer home.",
    description:
      "High-performance cleaning products powered by Bioquest Formula™ technology. Effective, concentrated, and biodegradable.",
    fullDescription:
      "Amway Home products are powered by Bioquest Formula™ technology, delivering high performance cleaning that is safe for your family and the environment. These concentrated formulas are biodegradable and dermatologically tested. From laundry to surfaces to dishwashing, Amway Home provides a powerful clean without harsh chemicals or toxic residues.",
    image: "/images/brands/amway-home-placeholder.jpg",
    benefits: ["Bioquest Formula™ technology", "Highly concentrated (saves money/waste)", "Biodegradable and safer ingredients", "Dermatologist tested"],
  },
  {
    id: "icook",
    name: "iCook",
    slug: "icook",
    tagline: "Healthy cooking made easy.",
    description:
      "Advanced cookware designed to retain nutrients and flavor. Vitalok™ cooking method allows you to cook with less oil and water.",
    fullDescription:
      "iCook cookware is designed to make healthy cooking simple and enjoyable. The key feature is the VITALOK™ cooking method, which creates a moisture seal between the pan and the lid. This allows you to cook foods in their own juices with little to no added water or oil, locking in more than a third more vitamins and minerals compared to traditional cooking methods. The DURAMIC™ non-stick coating is one of the toughest in the world.",
    image: "/images/brands/icook-placeholder.jpg",
    benefits: ["Vitalok™ cooking locks in nutrients", "Duramic™ non-stick coating", "Even heat distribution (Optitemp™)", "Cook with less oil/fat"],
  },
];
