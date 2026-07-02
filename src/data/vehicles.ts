export type VehicleCategory = "Moto" | "Pasola" | "Scooter";

export interface Vehicle {
  id: string;
  name: string;
  category: VehicleCategory;
  year: number;
  price: number;
  downPayment: number;
  image?: string;
  featured?: boolean;
}

export const vehicles: Vehicle[] = [
  {
    id: "m1",
    name: "Honda CG 125",
    category: "Moto",
    year: 2023,
    price: 185000,
    downPayment: 25000,
    featured: true,
  },
  {
    id: "m2",
    name: "Yamaha YBR 125",
    category: "Moto",
    year: 2024,
    price: 210000,
    downPayment: 30000,
    featured: true,
  },
  {
    id: "p1",
    name: "Italika 150",
    category: "Pasola",
    year: 2023,
    price: 145000,
    downPayment: 20000,
    featured: true,
  },
  {
    id: "s1",
    name: "Suzuki Address 110",
    category: "Scooter",
    year: 2024,
    price: 125000,
    downPayment: 18000,
    featured: true,
  },
  {
    id: "m3",
    name: "Honda XR 150",
    category: "Moto",
    year: 2023,
    price: 245000,
    downPayment: 35000,
  },
  {
    id: "p2",
    name: "Italika WS 150",
    category: "Pasola",
    year: 2022,
    price: 115000,
    downPayment: 15000,
  },
];

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("es-DO", { style: "currency", currency: "DOP", maximumFractionDigits: 0 }).format(value);
