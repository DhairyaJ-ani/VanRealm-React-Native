import { Plant } from "./plants";

export type Tour = {
  id: string;
  title: string;
  type: string;
  description: string;
  plantIds: string[];
};

export const tours: Tour[] = [
  {
    id: "immunity",
    title: "Immunity Boost",
    type: "Immunity Boosting",
    description:
      "Plants traditionally used to support immune resilience and recovery.",
    plantIds: ["tulsi", "amla", "guduchi"],
  },
  {
    id: "skin-care",
    title: "Skin Care",
    type: "Skin & Detox",
    description: "Plants commonly used in skin health and topical care.",
    plantIds: ["neem", "aloe", "turmeric"],
  },
  {
    id: "stress-management",
    title: "Stress Management",
    type: "Stress",
    description:
      "Ayush plants known for calming and adaptogenic nervous system support.",
    plantIds: ["ashwagandha", "brahmi", "tulsi"],
  },
  {
    id: "digestive-health",
    title: "Digestive Health",
    type: "Digestion",
    description: "Plants that traditionally support digestion and gut balance.",
    plantIds: ["turmeric", "amla", "aloe"],
  },
];

export function getPlantsInTour(tour: Tour, allPlants: Plant[]) {
  return allPlants.filter((plant) => tour.plantIds.includes(plant.id));
}
