export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  images?: string[];
  specs: {
    cpu: string;
    ram: string;
    storage: string;
    gpu?: string;
    screen?: string;
  };
  performance: {
    cpu: number;
    gpu: number;
    battery?: number;
    display?: number;
    multitasking?: number;
  };
  available: boolean;
}

export const MOCK_PRODUCTS: Product[] = [
  // Laptops
  {
    id: "1",
    name: "Dell XPS 15 9530",
    brand: "Dell",
    category: "laptops",
    price: 4500,
    rating: 4.8,
    reviews: 210,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800"
    ],
    specs: {
      cpu: "Intel Core i7-13700H",
      ram: "32GB DDR5",
      storage: "1TB SSD",
      gpu: "NVIDIA RTX 4060",
      screen: "15.6-inch OLED Touch",
    },
    performance: {
      cpu: 92,
      gpu: 85,
      battery: 78,
      display: 95,
      multitasking: 90
    },
    available: true,
  },
  {
    id: "2",
    name: "HP Spectre x360 14",
    brand: "HP",
    category: "laptops",
    price: 4200,
    rating: 4.7,
    reviews: 92,
    image: "https://images.unsplash.com/photo-1544006659-f0b21f04cb1d?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "Intel Core Ultra 7 155H",
      ram: "16GB LPDDR5x",
      storage: "512GB SSD",
      screen: "14-inch 2.8K OLED Touch",
    },
    performance: {
      cpu: 88,
      gpu: 75,
      battery: 92,
      display: 94,
      multitasking: 85
    },
    available: true,
  },
  {
    id: "3",
    name: "Lenovo ThinkPad X1 Carbon Gen 11",
    brand: "Lenovo",
    category: "laptops",
    price: 4800,
    rating: 4.9,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "Intel Core i7-1365U vPro",
      ram: "32GB LPDDR5",
      storage: "1TB SSD",
      screen: "14-inch 2.8K OLED",
    },
    performance: {
      cpu: 90,
      gpu: 65,
      battery: 95,
      display: 88,
      multitasking: 92
    },
    available: true,
  },
  {
    id: "4",
    name: "ASUS Zenbook 14 OLED",
    brand: "ASUS",
    category: "laptops",
    price: 3500,
    rating: 4.6,
    reviews: 74,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "AMD Ryzen 7 7730U",
      ram: "16GB LPDDR4X",
      storage: "512GB SSD",
      screen: "14-inch 2.8K OLED 90Hz",
    },
    performance: {
      cpu: 82,
      gpu: 60,
      battery: 88,
      display: 92,
      multitasking: 80
    },
    available: true,
  },
  {
    id: "16",
    name: "Microsoft Surface Laptop 5",
    brand: "Microsoft",
    category: "laptops",
    price: 3800,
    rating: 4.7,
    reviews: 56,
    image: "https://images.unsplash.com/photo-1589561253898-768105ca9118?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "Intel Core i7-1255U",
      ram: "16GB LPDDR5x",
      storage: "512GB SSD",
      screen: "13.5-inch PixelSense",
    },
    performance: {
      cpu: 80,
      gpu: 55,
      battery: 85,
      display: 90,
      multitasking: 82
    },
    available: true,
  },
  {
    id: "17",
    name: "Acer Swift Go 14",
    brand: "Acer",
    category: "laptops",
    price: 2800,
    rating: 4.4,
    reviews: 42,
    image: "https://images.unsplash.com/photo-1516387933999-ed3315e1dd1f?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "Intel Core i5-1335U",
      ram: "16GB LPDDR5",
      storage: "512GB SSD",
      screen: "14-inch OLED 90Hz",
    },
    performance: {
      cpu: 75,
      gpu: 50,
      battery: 80,
      display: 88,
      multitasking: 75
    },
    available: true,
  },
  // Gaming PCs
  {
    id: "5",
    name: "Alienware Aurora R16",
    brand: "Alienware",
    category: "gaming",
    price: 8500,
    rating: 4.7,
    reviews: 64,
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "Intel Core i9-14900KF",
      ram: "64GB DDR5",
      storage: "2TB SSD",
      gpu: "NVIDIA RTX 4080 Super",
    },
    performance: {
      cpu: 98,
      gpu: 96,
      multitasking: 95,
      display: 90
    },
    available: true,
  },
  {
    id: "6",
    name: "MSI Aegis RS 13th",
    brand: "MSI",
    category: "gaming",
    price: 7500,
    rating: 4.5,
    reviews: 38,
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "Intel Core i7-13700KF",
      ram: "32GB DDR5",
      storage: "2TB SSD",
      gpu: "NVIDIA RTX 4070 Ti",
    },
    performance: {
      cpu: 90,
      gpu: 88,
      multitasking: 85,
      display: 85
    },
    available: true,
  },
  {
    id: "7",
    name: "ROG Strix GA35",
    brand: "ASUS",
    category: "gaming",
    price: 9000,
    rating: 4.8,
    reviews: 45,
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "AMD Ryzen 9 7950X",
      ram: "64GB DDR5",
      storage: "2TB SSD",
      gpu: "NVIDIA RTX 4090",
    },
    performance: {
      cpu: 100,
      gpu: 100,
      multitasking: 98,
      display: 95
    },
    available: true,
  },
  {
    id: "18",
    name: "HP Omen 45L",
    brand: "HP",
    category: "gaming",
    price: 8000,
    rating: 4.6,
    reviews: 29,
    image: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "Intel Core i9-13900K",
      ram: "32GB DDR5",
      storage: "1TB SSD",
      gpu: "NVIDIA RTX 4080",
    },
    performance: {
      cpu: 95,
      gpu: 92,
      multitasking: 90,
      display: 88
    },
    available: true,
  },
  // MacBooks
  {
    id: "8",
    name: "MacBook Pro 14-inch M3",
    brand: "Apple",
    category: "macbooks",
    price: 6500,
    rating: 4.9,
    reviews: 112,
    image: "https://images.unsplash.com/photo-1517336714460-4c9889a79683?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "M3 Chip (8-core)",
      ram: "16GB Unified Memory",
      storage: "512GB SSD",
      screen: "14.2-inch Liquid Retina XDR",
    },
    performance: {
      cpu: 85,
      gpu: 80,
      battery: 95,
      display: 98,
      multitasking: 88
    },
    available: true,
  },
  {
    id: "9",
    name: "MacBook Pro 16-inch M3 Max",
    brand: "Apple",
    category: "macbooks",
    price: 9500,
    rating: 4.9,
    reviews: 128,
    image: "https://images.unsplash.com/photo-1611186871348-b1ec696e5237?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "M3 Max (16-core)",
      ram: "64GB Unified Memory",
      storage: "1TB SSD",
      gpu: "40-core GPU",
      screen: "16.2-inch Liquid Retina XDR",
    },
    performance: {
      cpu: 98,
      gpu: 95,
      battery: 92,
      display: 100,
      multitasking: 98
    },
    available: true,
  },
  {
    id: "10",
    name: "MacBook Air 13-inch M2",
    brand: "Apple",
    category: "macbooks",
    price: 4000,
    rating: 4.8,
    reviews: 245,
    image: "https://images.unsplash.com/photo-1521333674515-9569387c533d?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "M2 Chip (8-core)",
      ram: "8GB Unified Memory",
      storage: "256GB SSD",
      screen: "13.6-inch Liquid Retina",
    },
    performance: {
      cpu: 78,
      gpu: 70,
      battery: 98,
      display: 92,
      multitasking: 75
    },
    available: true,
  },
  {
    id: "19",
    name: "MacBook Pro 13-inch M2",
    brand: "Apple",
    category: "macbooks",
    price: 5000,
    rating: 4.7,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "M2 Chip (8-core)",
      ram: "16GB Unified Memory",
      storage: "512GB SSD",
      screen: "13.3-inch Retina",
    },
    performance: {
      cpu: 80,
      gpu: 75,
      battery: 94,
      display: 90,
      multitasking: 82
    },
    available: true,
  },
  // Monitors
  {
    id: "11",
    name: "ASUS ROG Swift PG32UCDM",
    brand: "ASUS",
    category: "monitors",
    price: 3500,
    rating: 4.9,
    reviews: 42,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "N/A",
      ram: "N/A",
      storage: "N/A",
      screen: "32-inch 4K QD-OLED 240Hz",
    },
    performance: {
      cpu: 0,
      gpu: 0,
      display: 100,
      multitasking: 0
    },
    available: true,
  },
  {
    id: "12",
    name: "Samsung Odyssey Neo G9",
    brand: "Samsung",
    category: "monitors",
    price: 5500,
    rating: 4.8,
    reviews: 56,
    image: "https://images.unsplash.com/photo-1551645120-d70bfe84c826?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "N/A",
      ram: "N/A",
      storage: "N/A",
      screen: "49-inch Dual QHD Mini-LED 240Hz",
    },
    performance: {
      cpu: 0,
      gpu: 0,
      display: 98,
      multitasking: 0
    },
    available: true,
  },
  {
    id: "20",
    name: "LG UltraGear 27-inch",
    brand: "LG",
    category: "monitors",
    price: 2000,
    rating: 4.6,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "N/A",
      ram: "N/A",
      storage: "N/A",
      screen: "27-inch QHD Nano IPS 165Hz",
    },
    performance: {
      cpu: 0,
      gpu: 0,
      display: 92,
      multitasking: 0
    },
    available: true,
  },
  {
    id: "21",
    name: "Dell UltraSharp 32 4K",
    brand: "Dell",
    category: "monitors",
    price: 3000,
    rating: 4.8,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1545670723-196ed0954986?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "N/A",
      ram: "N/A",
      storage: "N/A",
      screen: "31.5-inch 4K IPS Black",
    },
    performance: {
      cpu: 0,
      gpu: 0,
      display: 95,
      multitasking: 0
    },
    available: true,
  },
  // Workstations
  {
    id: "22",
    name: "Mac Studio M2 Ultra",
    brand: "Apple",
    category: "workstations",
    price: 12000,
    rating: 5.0,
    reviews: 34,
    image: "https://images.unsplash.com/photo-1625766127993-990a9274bc97?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "M2 Ultra (24-core)",
      ram: "128GB Unified Memory",
      storage: "2TB SSD",
      gpu: "76-core GPU",
    },
    performance: {
      cpu: 100,
      gpu: 98,
      multitasking: 100,
      display: 95
    },
    available: true,
  },
  {
    id: "23",
    name: "Dell Precision 7960",
    brand: "Dell",
    category: "workstations",
    price: 15000,
    rating: 4.9,
    reviews: 12,
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "Intel Xeon w9-3495X",
      ram: "256GB DDR5 ECC",
      storage: "4TB NVMe SSD",
      gpu: "NVIDIA RTX 6000 Ada",
    },
    performance: {
      cpu: 100,
      gpu: 100,
      multitasking: 100,
      display: 90
    },
    available: true,
  },
  {
    id: "24",
    name: "HP Z8 Fury G5",
    brand: "HP",
    category: "workstations",
    price: 14000,
    rating: 4.8,
    reviews: 8,
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "Intel Xeon w7-2495X",
      ram: "128GB DDR5 ECC",
      storage: "2TB SSD",
      gpu: "NVIDIA RTX A5000",
    },
    performance: {
      cpu: 95,
      gpu: 92,
      multitasking: 98,
      display: 88
    },
    available: true,
  },
  // Accessories
  {
    id: "13",
    name: "Logitech MX Master 3S",
    brand: "Logitech",
    category: "accessories",
    price: 800,
    rating: 4.9,
    reviews: 450,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "N/A",
      ram: "N/A",
      storage: "N/A",
    },
    performance: {
      cpu: 0,
      gpu: 0,
      battery: 95,
      multitasking: 0
    },
    available: true,
  },
  {
    id: "14",
    name: "Keychron Q6 Pro",
    brand: "Keychron",
    category: "accessories",
    price: 1200,
    rating: 4.7,
    reviews: 88,
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "N/A",
      ram: "N/A",
      storage: "N/A",
    },
    performance: {
      cpu: 0,
      gpu: 0,
      battery: 90,
      multitasking: 0
    },
    available: true,
  },
  {
    id: "15",
    name: "Sony WH-1000XM5",
    brand: "Sony",
    category: "accessories",
    price: 1500,
    rating: 4.8,
    reviews: 320,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=800",
    specs: {
      cpu: "N/A",
      ram: "N/A",
      storage: "N/A",
    },
    performance: {
      cpu: 0,
      gpu: 0,
      battery: 92,
      multitasking: 0
    },
    available: true,
  },
];
