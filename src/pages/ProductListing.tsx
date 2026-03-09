import { motion } from "motion/react";
import { 
  Search, 
  Filter, 
  ChevronDown, 
  Star, 
  Cpu, 
  MemoryStick as Memory, 
  HardDrive, 
  Monitor,
  CheckCircle2,
  X
} from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { Link } from "react-router-dom";
import * as React from "react";
import { cn } from "@/src/lib/utils";

import { Product, MOCK_PRODUCTS } from "../constants/products";
import { 
  collection, 
  onSnapshot, 
  query, 
  orderBy,
  addDoc,
  getDocs,
  deleteDoc,
  doc
} from "firebase/firestore";
import { db } from "../firebase";
import { useFirebase, OperationType, handleFirestoreError } from "../contexts/FirebaseContext";

export function ProductListing() {
  const { isAdmin } = useFirebase();
  const [products, setProducts] = React.useState<Product[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [isFilterOpen, setIsFilterOpen] = React.useState(false);
  const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null);
  const [priceRange, setPriceRange] = React.useState([0, 15000]);
  const [searchQuery, setSearchQuery] = React.useState("");

  React.useEffect(() => {
    const q = query(collection(db, "products"), orderBy("name"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const productData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Product[];
      setProducts(productData);
      setLoading(false);
      
      // Auto-seed if empty and admin
      if (productData.length === 0 && isAdmin) {
        console.log("Auto-seeding products from ProductListing...");
        seedProducts();
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, "products");
    });

    return () => unsubscribe();
  }, [isAdmin]);

  const seedProducts = async () => {
    try {
      const productsCol = collection(db, "products");
      const snapshot = await getDocs(productsCol);
      
      // Clear existing products first to ensure fresh data
      if (snapshot.docs.length > 0) {
        for (const docSnap of snapshot.docs) {
          await deleteDoc(doc(db, "products", docSnap.id));
        }
      }

      for (const product of MOCK_PRODUCTS) {
        const { id, ...rest } = product;
        await addDoc(productsCol, rest);
      }
      console.log("Successfully seeded products from ProductListing");
    } catch (error) {
      console.error("Error seeding products:", error);
    }
  };

  const categories = ["laptops", "gaming", "macbooks", "monitors", "workstations", "accessories"];
  const brands = ["Apple", "Razer", "Dell", "ASUS", "Lenovo", "Alienware", "HP", "MSI", "Samsung", "Logitech", "Keychron", "Sony"];

  const filteredProducts = products.filter((p) => {
    const matchesCategory = !selectedCategory || p.category === selectedCategory;
    const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesPrice && matchesSearch;
  });

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 space-y-6 md:space-y-0">
        <div className="space-y-2">
          <h1 className="font-display text-4xl font-bold tracking-tight">Explore Our Inventory</h1>
          <p className="text-zinc-600 dark:text-zinc-400">Showing {filteredProducts.length} high-performance devices</p>
          {isAdmin && (
            <Button variant="outline" size="sm" onClick={seedProducts}>
              {products.length === 0 ? "Seed Initial Data" : "Refresh Inventory Data"}
            </Button>
          )}
        </div>
        <div className="flex items-center space-x-4 w-full md:w-auto">
          <div className="relative flex-grow md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search devices..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
          <Button
            variant="outline"
            size="icon"
            className="md:hidden"
            onClick={() => setIsFilterOpen(true)}
          >
            <Filter className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar Filters */}
        <aside className="hidden lg:block space-y-10">
          <div className="space-y-6">
            <h3 className="font-display font-bold text-lg uppercase tracking-wider text-zinc-500 text-xs">Categories</h3>
            <div className="space-y-3">
              <button
                onClick={() => setSelectedCategory(null)}
                className={cn(
                  "block w-full text-left px-4 py-2 rounded-xl text-sm font-medium transition-colors",
                  !selectedCategory ? "bg-black text-white dark:bg-white dark:text-black" : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
                )}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "block w-full text-left px-4 py-2 rounded-xl text-sm font-medium transition-colors capitalize",
                    selectedCategory === cat ? "bg-black text-white dark:bg-white dark:text-black" : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-display font-bold text-lg uppercase tracking-wider text-zinc-500 text-xs">Price Range</h3>
            <div className="space-y-4">
              <input
                type="range"
                min="0"
                max="15000"
                step="500"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-sm font-medium">
                <span>₹0</span>
                <span className="text-blue-600">Up to ₹{priceRange[1]}</span>
                <span>₹15k+</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-display font-bold text-lg uppercase tracking-wider text-zinc-500 text-xs">Brands</h3>
            <div className="grid grid-cols-2 gap-2">
              {brands.map((brand) => (
                <button
                  key={brand}
                  className="px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs font-medium hover:border-blue-500 transition-colors"
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredProducts.length === 0 ? (
              <div className="col-span-full py-20 text-center space-y-6">
                <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center mx-auto">
                  <Search className="w-10 h-10 text-zinc-400" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-bold">No devices found</h3>
                  <p className="text-zinc-500 max-w-xs mx-auto">
                    We couldn't find any devices matching your filters. Try adjusting your search or category.
                  </p>
                </div>
                {!isAdmin && (
                  <p className="text-sm text-zinc-400 italic">
                    If you are the administrator, please log in to seed the initial inventory.
                  </p>
                )}
              </div>
            ) : (
              filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="group"
              >
                <Card className="h-full flex flex-col hover:shadow-xl transition-all duration-300">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                        product.available ? "bg-emerald-500 text-white" : "bg-zinc-500 text-white"
                      )}>
                        {product.available ? "Available" : "Out of Stock"}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4 glass px-2 py-1 rounded-lg flex items-center space-x-1">
                      <Star className="w-3 h-3 text-yellow-500 fill-current" />
                      <span className="text-[10px] font-bold">{product.rating}</span>
                    </div>
                  </div>
                  <div className="p-6 flex-grow flex flex-col space-y-6">
                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">{product.brand}</span>
                        <span className="text-blue-600 font-display font-bold text-lg">₹{product.price}<span className="text-zinc-400 text-xs font-normal">/mo</span></span>
                      </div>
                      <h3 className="font-display font-bold text-lg leading-tight group-hover:text-blue-600 transition-colors">
                        {product.name}
                      </h3>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2 text-zinc-500">
                        <Cpu className="w-4 h-4" />
                        <span className="text-[10px] font-medium truncate">{product.specs.cpu}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-zinc-500">
                        <Memory className="w-4 h-4" />
                        <span className="text-[10px] font-medium truncate">{product.specs.ram}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-zinc-500">
                        <HardDrive className="w-4 h-4" />
                        <span className="text-[10px] font-medium truncate">{product.specs.storage}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-zinc-500">
                        <Monitor className="w-4 h-4" />
                        <span className="text-[10px] font-medium truncate">{product.specs.screen || "N/A"}</span>
                      </div>
                    </div>

                    <div className="pt-4 mt-auto">
                      <Link to={`/rentals/${product.id}`} className="block">
                        <Button variant="primary" className="w-full rounded-xl" disabled={!product.available}>
                          {product.available ? "Rent Now" : "Notify Me"}
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )))}
          </div>
        </div>
      </div>

      {/* Mobile Filter Modal */}
      {isFilterOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex justify-end"
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            className="w-full max-w-xs bg-white dark:bg-zinc-950 h-full p-8 space-y-12 overflow-y-auto"
          >
            <div className="flex justify-between items-center">
              <h2 className="font-display text-2xl font-bold">Filters</h2>
              <Button variant="ghost" size="icon" onClick={() => setIsFilterOpen(false)}>
                <X className="w-6 h-6" />
              </Button>
            </div>
            {/* Re-use sidebar filters here for mobile */}
            <div className="space-y-12">
              {/* Categories */}
              <div className="space-y-6">
                <h3 className="font-display font-bold text-lg uppercase tracking-wider text-zinc-500 text-xs">Categories</h3>
                <div className="grid grid-cols-1 gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setIsFilterOpen(false);
                      }}
                      className={cn(
                        "px-4 py-3 rounded-xl border text-sm font-medium text-left",
                        selectedCategory === cat ? "bg-black text-white border-black" : "border-zinc-200"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              {/* Add more filters as needed */}
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
