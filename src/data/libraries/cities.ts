import type { LocationId } from "./types";

export type CityDef = {
  id: string;
  name: string;
  country: string;
  region: string;
  x: number;
  y: number;
  accent: string;
  backdrop: string;
  symbol: string;
  locations: LocationId[];
};

const allLocations: LocationId[] = [
  "airport",
  "office",
  "coffee-shop",
  "supermarket",
  "hotel",
  "train-station",
  "library",
  "gym",
  "apartment",
  "restaurant",
  "coworking",
];

export const cities: CityDef[] = [
  { id: "london", name: "London", country: "United Kingdom", region: "Europe", x: 48, y: 31, accent: "#8a4f45", backdrop: "mist", symbol: "LHR", locations: allLocations },
  { id: "amsterdam", name: "Amsterdam", country: "Netherlands", region: "Europe", x: 51, y: 29, accent: "#d07a42", backdrop: "canal", symbol: "AMS", locations: ["airport", "train-station", "hotel", "coffee-shop", "restaurant", "coworking"] },
  { id: "lisbon", name: "Lisbon", country: "Portugal", region: "Europe", x: 43, y: 39, accent: "#c78a32", backdrop: "tiles", symbol: "LIS", locations: ["airport", "hotel", "restaurant", "apartment", "coffee-shop", "train-station"] },
  { id: "berlin", name: "Berlin", country: "Germany", region: "Europe", x: 54, y: 31, accent: "#5e6f69", backdrop: "concrete", symbol: "BER", locations: ["office", "coworking", "apartment", "train-station", "restaurant", "gym"] },
  { id: "new-york", name: "New York", country: "United States", region: "North America", x: 27, y: 36, accent: "#bf5f43", backdrop: "grid", symbol: "NYC", locations: ["airport", "office", "hotel", "restaurant", "apartment", "coffee-shop", "gym"] },
  { id: "toronto", name: "Toronto", country: "Canada", region: "North America", x: 25, y: 31, accent: "#9c4e52", backdrop: "lake", symbol: "YYZ", locations: ["airport", "office", "library", "apartment", "supermarket", "coworking"] },
  { id: "singapore", name: "Singapore", country: "Singapore", region: "Asia", x: 77, y: 58, accent: "#3c7c6d", backdrop: "garden", symbol: "SIN", locations: ["airport", "office", "hotel", "restaurant", "supermarket", "coworking"] },
  { id: "tokyo", name: "Tokyo", country: "Japan", region: "Asia", x: 88, y: 38, accent: "#9c526f", backdrop: "neon", symbol: "TYO", locations: ["airport", "office", "train-station", "restaurant", "apartment", "coffee-shop"] },
  { id: "sydney", name: "Sydney", country: "Australia", region: "Oceania", x: 88, y: 76, accent: "#39788a", backdrop: "harbour", symbol: "SYD", locations: ["airport", "office", "hotel", "gym", "restaurant", "apartment"] },
  { id: "cape-town", name: "Cape Town", country: "South Africa", region: "Africa", x: 52, y: 76, accent: "#a76544", backdrop: "coast", symbol: "CPT", locations: ["airport", "hotel", "restaurant", "gym", "coffee-shop", "supermarket"] },
];

export function getCity(id: string) {
  return cities.find((city) => city.id === id) ?? cities[0]!;
}

export function citiesForLocation(locationId: LocationId) {
  const compatible = cities.filter((city) => city.locations.includes(locationId));
  return compatible.length ? compatible : cities;
}
