export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  description: string;
  image: string; // Placeholder path
}

export const teamMembers: TeamMember[] = [
  {
    id: "shy",
    name: "Shy",
    role: "Skin Specialist",
    specialty: "Skin",
    description: "Expert in skincare analysis and personalized routines.",
    image: "/images/team/shy-placeholder.jpg",
  },
  {
    id: "tri",
    name: "Tri",
    role: "Skin Specialist",
    specialty: "Skin",
    description: "Passionate about dermatology and healthy aging.",
    image: "/images/team/tri-placeholder.jpg",
  },
  {
    id: "dulla",
    name: "Dulla",
    role: "Fitness Coach",
    specialty: "Fitness",
    description: "Certified trainer focusing on functional movement and strength.",
    image: "/images/team/dulla-placeholder.jpg",
  },
  {
    id: "nick",
    name: "Nick",
    role: "Nutrilite Ambassador",
    specialty: "Nutrilite",
    description: "Deep knowledge of plant-based nutrition and supplementation.",
    image: "/images/team/nick-placeholder.jpg",
  },
  {
    id: "kelvin",
    name: "Kelvin",
    role: "Event Coordinator",
    specialty: "Events",
    description: "Organizer of community wellness events and workshops.",
    image: "/images/team/kelvin-placeholder.jpg",
  },
];






