import car1 from "@/assets/car-1.jpg";
import car2 from "@/assets/car-2.jpg";
import car3 from "@/assets/car-3.jpg";
import car4 from "@/assets/car-4.jpg";
import car5 from "@/assets/car-5.jpg";
import car6 from "@/assets/car-6.jpg";
import car7 from "@/assets/car-7.jpg";
import car8 from "@/assets/car-8.jpg";

export type VehicleStatus = "available" | "sold" | "reserved";

export interface FinanceQuote {
  monthlyPayment: number;
  cashPrice: number;
  deposit: number;
  amountOfCredit: number;
  firstPayment: number;
  monthlyPayments: number; // count
  finalPayment: number;
  totalPayable: number;
  adminFee: number;
  optionToPurchaseFee: number;
  fixedRate: number;
  apr: number;
}

export interface Vehicle {
  id: string;
  slug: string;
  make: string;
  model: string;
  variant: string;
  year: number;
  plate: string;
  price: number;
  mileage: number;
  fuel: "Petrol" | "Diesel" | "Hybrid" | "Electric";
  transmission: "Manual" | "Automatic";
  bodyStyle: string;
  colour: string;
  doors: number;
  engineSize: number;
  mpg: number;
  roadTax: number;
  firstRegDate: string;
  status: VehicleStatus;
  image: string;
  gallery: string[];
  shortDescription: string;
  description: string;
  features: string[];
  finance: FinanceQuote;
  addedDate: string;
  featured?: boolean;
}

function quote(price: number): FinanceQuote {
  const deposit = Math.round(price * 0.1);
  const credit = price - deposit;
  // Match Ian Shammon's pattern: 58 monthly payments, ~13.40% APR HP
  const monthly = Math.round(credit * 0.02255 * 100) / 100;
  const finalPayment = monthly + 1;
  const totalPayable = Math.round((deposit + monthly * 58 + finalPayment) * 100) / 100;
  return {
    monthlyPayment: monthly,
    cashPrice: price,
    deposit,
    amountOfCredit: credit,
    firstPayment: monthly,
    monthlyPayments: 58,
    finalPayment,
    totalPayable,
    adminFee: 0,
    optionToPurchaseFee: 1,
    fixedRate: 13.4,
    apr: 13.4,
  };
}

export const VEHICLES: Vehicle[] = [
  {
    id: "1",
    slug: "lexus-nx-300h-2019",
    make: "Lexus",
    model: "NX",
    variant: "2.5 300H SUV petrol hybrid E-CVT 4WD",
    year: 2019,
    plate: "19",
    price: 17995,
    mileage: 58000,
    fuel: "Hybrid",
    transmission: "Automatic",
    bodyStyle: "Estate",
    colour: "White",
    doors: 5,
    engineSize: 2494,
    mpg: 0,
    roadTax: 200,
    firstRegDate: "11/6/2019",
    status: "sold",
    image: car1,
    gallery: [car1, car1, car1],
    shortDescription: "SOLD SOLD SOLD",
    description:
      "AT IAN SHAMMON WE ARE PLEASED TO OFFER THIS STUNNING EXAMPLE OF THIS 2019 LEXUS NX 2.5 300h SUV 5dr PETROL HYBRID E-CVT 4WD - IN THE BEST COLOUR COMBO MET WHITE AND GREY ALLOYS. VERY COMPETITIVELY PRICED LEXUS NX AT £17,995 - BEAUTIFUL CAR.",
    features: [
      "Heated leather seats",
      "Reversing camera",
      "Sat Nav",
      "Cruise control",
      "Bluetooth",
      "Climate control",
      "Parking sensors",
      "Alloy wheels",
    ],
    finance: quote(17995),
    addedDate: "2025-01-15",
    featured: true,
  },
  {
    id: "2",
    slug: "seat-leon-fr-2022",
    make: "SEAT",
    model: "Leon",
    variant: "1.5 TSI EVO FR ESTATE",
    year: 2022,
    plate: "22",
    price: 13995,
    mileage: 50000,
    fuel: "Petrol",
    transmission: "Manual",
    bodyStyle: "Estate",
    colour: "Blue",
    doors: 5,
    engineSize: 1498,
    mpg: 47,
    roadTax: 200,
    firstRegDate: "27/6/2022",
    status: "available",
    image: car2,
    gallery: [car2, car2, car2],
    shortDescription: "50,000 MILES - ONE OWNER CAR FROM NEW - FR EVO ESTATE - SERVICE HISTORY",
    description:
      "AT IAN SHAMMON WE ARE PLEASED TO OFFER THIS STUNNING EXAMPLE OF THIS SEAT LEON FR 1.5 TSI EVO ESTATE - FIVE DOOR 6 SPEED MANUAL - IN THE VERY POPULAR MET BLUE. NICE MILEAGE CAR 50,000 MILES AND ONLY ONE OWNER FROM NEW. VERY WELL MAINTAINED CAR.",
    features: [
      "FR styling",
      "Full service history",
      "One owner",
      "6 speed manual",
      "Estate practicality",
      "Alloys",
    ],
    finance: quote(13995),
    addedDate: "2025-02-20",
    featured: true,
  },
  {
    id: "3",
    slug: "nissan-juke-n-connecta-2023",
    make: "Nissan",
    model: "Juke",
    variant: "DIG-T N-CONNECTA",
    year: 2023,
    plate: "23",
    price: 10695,
    mileage: 65000,
    fuel: "Petrol",
    transmission: "Manual",
    bodyStyle: "Hatchback",
    colour: "White",
    doors: 5,
    engineSize: 999,
    mpg: 47,
    roadTax: 200,
    firstRegDate: "7/3/2023",
    status: "available",
    image: car3,
    gallery: [car3, car3, car3],
    shortDescription: "1 OWNER, 65,000 MILES, SERVICE HISTORY.",
    description:
      "WE HAVE FOR SALE A 2023/23 PLATE NEW SHAPE NISSAN JUKE 1.0 DIG-T N-CONNECTA FIVE DOOR. WHAT GREAT VALUE CAR THIS IS AT £10,695.00. GREAT SPEC WITH THIS CAR — SEE THE SPEC LIST FOR ALL THE DETAILS. THIS REALLY LOOKS WELL IN THE WHITE.",
    features: [
      "N-Connecta spec",
      "One owner",
      "Service history",
      "Apple CarPlay",
      "Reversing camera",
      "Alloys",
    ],
    finance: quote(10695),
    addedDate: "2025-03-01",
    featured: true,
  },
  {
    id: "4",
    slug: "toyota-aygo-x-pure-2023",
    make: "Toyota",
    model: "AYGO X",
    variant: "VVT-I PURE",
    year: 2023,
    plate: "72",
    price: 9695,
    mileage: 31000,
    fuel: "Petrol",
    transmission: "Manual",
    bodyStyle: "Hatchback",
    colour: "Silver",
    doors: 5,
    engineSize: 998,
    mpg: 58,
    roadTax: 200,
    firstRegDate: "23/1/2023",
    status: "available",
    image: car4,
    gallery: [car4, car4, car4],
    shortDescription: "NEW SHAPE, 1 OWNER, 31,000 MILES, SERVICE HISTORY.",
    description:
      "WHAT A GREAT BUY WE HAVE ARRIVING NEXT WEEK, THIS NEW SHAPE TOYOTA AYGO X 1.0 PURE FIVE DOOR HAS ONLY HAD 1 OWNER FROM NEW WITH JUST 31,000 MILES ON THE CLOCK. THIS CAR SHOULD RETAIL FOR £10,550 — MY PRICE ONLY £9,695. TWO KEYS AND HPI CLEAR.",
    features: ["New shape", "One owner", "Two keys", "HPI clear", "Service history", "Low mileage"],
    finance: quote(9695),
    addedDate: "2025-03-05",
    featured: true,
  },
  {
    id: "5",
    slug: "suzuki-swift-attitude-2019",
    make: "Suzuki",
    model: "Swift",
    variant: "ATTITUDE DUALJET",
    year: 2019,
    plate: "68",
    price: 8995,
    mileage: 28000,
    fuel: "Petrol",
    transmission: "Manual",
    bodyStyle: "Hatchback",
    colour: "Blue",
    doors: 5,
    engineSize: 1242,
    mpg: 51,
    roadTax: 200,
    firstRegDate: "30/1/2019",
    status: "available",
    image: car5,
    gallery: [car5, car5, car5],
    shortDescription: "2 OWNERS, 28,000 MILES, 5 SUZUKI MAIN AGENT STAMPS, LOVELY CAR.",
    description:
      "YET ANOTHER GREAT FIND, THIS 2019/68 PLATE SUZUKI SWIFT 1.2 DUALJET ATTITUDE FIVE DOOR HAS ONLY HAD TWO OWNERS FROM NEW WITH JUST 28,000 MILES ON THE CLOCK. GREAT SERVICE HISTORY WITH 5 MAIN AGENT STAMPS IN THE SERVICE BOOK. GREAT SPEC TOO.",
    features: [
      "5 main agent stamps",
      "Two owners",
      "Low mileage",
      "Bluetooth",
      "DAB radio",
      "Alloys",
    ],
    finance: quote(8995),
    addedDate: "2025-02-15",
  },
  {
    id: "6",
    slug: "nissan-micra-acenta-2020",
    make: "Nissan",
    model: "Micra",
    variant: "IG-T ACENTA",
    year: 2020,
    plate: "70",
    price: 8995,
    mileage: 36000,
    fuel: "Petrol",
    transmission: "Manual",
    bodyStyle: "Hatchback",
    colour: "White",
    doors: 5,
    engineSize: 999,
    mpg: 47,
    roadTax: 200,
    firstRegDate: "4/11/2020",
    status: "available",
    image: car6,
    gallery: [car6, car6, car6],
    shortDescription: "1 OWNER, 36,000 MILES, 4 SERVICE STAMPS, ARR/THIS WEEK.",
    description:
      "WE HAVE FOR SALE A LOVELY 2020/70 PLATE NISSAN MICRA 1.0 IG-T 100 ACENTA FIVE DOOR IN WHITE. THIS CAR HAS ONLY HAD ONE OWNER FROM NEW WITH JUST 36,000 MILES ON THE CLOCK WITH GREAT SERVICE HISTORY. GREAT SPEC TOO.",
    features: [
      "One owner",
      "Service history",
      "Apple CarPlay",
      "Cruise control",
      "DAB radio",
      "Alloys",
    ],
    finance: quote(8995),
    addedDate: "2025-02-25",
  },
  {
    id: "7",
    slug: "ford-fiesta-trend-2019",
    make: "Ford",
    model: "Fiesta",
    variant: "1.1 TREND",
    year: 2019,
    plate: "69",
    price: 8995,
    mileage: 38000,
    fuel: "Petrol",
    transmission: "Manual",
    bodyStyle: "Hatchback",
    colour: "Silver",
    doors: 5,
    engineSize: 1084,
    mpg: 48,
    roadTax: 200,
    firstRegDate: "31/12/2019",
    status: "available",
    image: car7,
    gallery: [car7, car7, car7],
    shortDescription: "ONLY 38,000 MILES - HIGH SPEC FIESTA - SERVICE HISTORY. 1.1 PETROL",
    description:
      "AT IAN SHAMMON WE ARE PLEASED TO OFFER THIS STUNNING EXAMPLE OF THIS 2019 FORD FIESTA TREND 1.1 PETROL FIVE DOOR 5 SPEED MANUAL IN THE VERY POPULAR MET SILVER. NICE LOW MILEAGE CAR WITH JUST 38,000 MILES AND ONLY TWO OWNERS FROM NEW. VERY WELL MAINTAINED.",
    features: [
      "High spec Trend",
      "Two owners",
      "Service history",
      "SYNC infotainment",
      "Apple CarPlay",
      "Alloys",
    ],
    finance: quote(8995),
    addedDate: "2025-02-10",
  },
  {
    id: "8",
    slug: "renault-captur-dynamique-2018",
    make: "Renault",
    model: "Captur",
    variant: "DYNAMIQUE NAV TCE",
    year: 2018,
    plate: "18",
    price: 8295,
    mileage: 34000,
    fuel: "Petrol",
    transmission: "Manual",
    bodyStyle: "Hatchback",
    colour: "Blue",
    doors: 5,
    engineSize: 898,
    mpg: 55,
    roadTax: 200,
    firstRegDate: "3/3/2018",
    status: "available",
    image: car8,
    gallery: [car8, car8, car8],
    shortDescription: "1 OWNER, 34,000 MILES, 6 MAIN DEALER SERVICE STAMPS.",
    description:
      "YET ANOTHER NEW CAR IN TO STOCK, THIS TIME WE HAVE A 2018/18 RENAULT CAPTUR 0.9 TCE DYNAMIQUE FIVE DOOR IN MET BLUE. JUST 1 OWNER FROM NEW WITH 34,000 MILES ON THE CLOCK, THIS CAR HAS 6 MAIN DEALER SERVICE STAMPS IN THE SERVICE BOOK. THE SPEC ON THIS CAR IS GREAT.",
    features: [
      "6 main dealer stamps",
      "One owner",
      "Sat Nav",
      "Cruise control",
      "DAB radio",
      "Alloys",
    ],
    finance: quote(8295),
    addedDate: "2025-02-05",
  },
  {
    id: "9",
    slug: "mini-cooper-convertible-2016",
    make: "MINI",
    model: "Mini",
    variant: "1.5 COOPER CONVERTIBLE",
    year: 2016,
    plate: "66",
    price: 7995,
    mileage: 57000,
    fuel: "Petrol",
    transmission: "Manual",
    bodyStyle: "Convertible",
    colour: "Grey",
    doors: 2,
    engineSize: 1499,
    mpg: 57,
    roadTax: 35,
    firstRegDate: "30/11/2016",
    status: "available",
    image: car1,
    gallery: [car1, car1, car1],
    shortDescription: "ONLY 57,000 MILES, SERVICE HISTORY, CONVERTIBLE.",
    description:
      "SUMMER IS ON THE WAY AND WE HAVE THE CAR FOR YOU TO ENJOY IT. WE HAVE A LOVELY 2016/66 PLATE MINI COOPER 1.5 CONVERTIBLE IN MET GREY. THIS CAR REALLY LOOKS THE PART IN THIS COLOUR. LOW MILES AND REALLY HAS BEEN LOOKED AFTER INSIDE AND OUT.",
    features: [
      "Convertible",
      "Low road tax",
      "Service history",
      "Bluetooth",
      "Alloys",
      "Half leather",
    ],
    finance: quote(7995),
    addedDate: "2025-01-30",
  },
  {
    id: "10",
    slug: "ford-ka-plus-zetec-2017",
    make: "Ford",
    model: "KA+",
    variant: "ZETEC",
    year: 2017,
    plate: "67",
    price: 6495,
    mileage: 48000,
    fuel: "Petrol",
    transmission: "Manual",
    bodyStyle: "Hatchback",
    colour: "Grey",
    doors: 5,
    engineSize: 1198,
    mpg: 57,
    roadTax: 200,
    firstRegDate: "28/11/2017",
    status: "available",
    image: car2,
    gallery: [car2, car2, car2],
    shortDescription: "2 OWNERS, 48,000 MILES, 6 SERVICE STAMPS, POPULAR CAR.",
    description:
      "ANOTHER NEW CAR IN TO STOCK — THIS 2017/67 PLATE NEW SHAPE FORD KA+ ZETEC FIVE DOOR HAS ONLY HAD 2 OWNERS FROM NEW WITH JUST 48,000 MILES ON THE CLOCK. THE SERVICE HISTORY HAS 6 SERVICE STAMPS IN IT. THE ZETEC MODEL HAS A REALLY GOOD SPEC.",
    features: ["6 service stamps", "Two owners", "Zetec spec", "Bluetooth", "DAB radio", "Air con"],
    finance: quote(6495),
    addedDate: "2025-01-25",
  },
];

export const MAKES = Array.from(new Set(VEHICLES.map((v) => v.make))).sort();
export const FUELS = ["Petrol", "Diesel", "Hybrid", "Electric"] as const;
export const TRANSMISSIONS = ["Manual", "Automatic"] as const;

export function getVehicleBySlug(slug: string): Vehicle | undefined {
  return VEHICLES.find((v) => v.slug === slug);
}

export function getFeaturedVehicles(): Vehicle[] {
  return VEHICLES.filter((v) => v.featured);
}

export function getRecentVehicles(limit = 4): Vehicle[] {
  return [...VEHICLES].sort((a, b) => b.addedDate.localeCompare(a.addedDate)).slice(0, limit);
}
