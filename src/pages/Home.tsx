import { motion } from "motion/react";
import { 
  Search, 
  Laptop, 
  Gamepad2, 
  Monitor, 
  Cpu, 
  Truck, 
  Calendar, 
  Building2, 
  Zap,
  ArrowRight,
  Star,
  CheckCircle2,
  Phone
} from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { Link } from "react-router-dom";
import * as React from "react";
import { cn } from "@/src/lib/utils";
import { collection, onSnapshot, query, limit, getDocs, addDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import { useFirebase } from "../contexts/FirebaseContext";
import { MOCK_PRODUCTS } from "../constants/products";

export function Home() {
  const { isAdmin } = useFirebase();
  const [counts, setCounts] = React.useState<Record<string, number>>({
    laptops: 0,
    gaming: 0,
    macbooks: 0,
    monitors: 0,
    accessories: 0
  });
  const [featuredProducts, setFeaturedProducts] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const q = query(collection(db, "products"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const newCounts: Record<string, number> = {
        laptops: 0,
        gaming: 0,
        macbooks: 0,
        monitors: 0,
        accessories: 0
      };
      snapshot.docs.forEach(doc => {
        const data = doc.data();
        if (data.category && newCounts[data.category] !== undefined) {
          newCounts[data.category]++;
        }
      });
      setCounts(newCounts);
      setFeaturedProducts(snapshot.docs.slice(0, 3).map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);

      // Auto-seed if empty and admin
      if (snapshot.docs.length === 0 && isAdmin) {
        console.log("Auto-seeding products from Home...");
        seedData();
      }
    });
    return () => unsubscribe();
  }, [isAdmin]);

  const seedData = async () => {
    try {
      const productsCol = collection(db, "products");
      for (const product of MOCK_PRODUCTS) {
        const { id, ...rest } = product;
        await addDoc(productsCol, rest);
      }
      console.log("Successfully seeded products");
    } catch (error) {
      console.error("Error auto-seeding products:", error);
    }
  };

  const categories = [
    { name: "Laptops", icon: Laptop, count: counts.laptops, color: "blue", path: "/rentals?category=laptops" },
    { name: "Gaming PCs", icon: Gamepad2, count: counts.gaming, color: "purple", path: "/rentals?category=gaming" },
    { name: "MacBooks", icon: Cpu, count: counts.macbooks, color: "zinc", path: "/rentals?category=macbooks" },
    { name: "Monitors", icon: Monitor, count: counts.monitors, color: "emerald", path: "/rentals?category=monitors" },
    { name: "Accessories", icon: Zap, count: counts.accessories, color: "orange", path: "/rentals?category=accessories" },
  ];

  const features = [
    { title: "Same Day Delivery", desc: "Get your device within 24 hours in major cities.", icon: Truck },
    { title: "Flexible Plans", desc: "Daily, weekly, or monthly rentals to suit your needs.", icon: Calendar },
    { title: "Corporate Rentals", desc: "Bulk rentals for teams with dedicated support.", icon: Building2 },
    { title: "Upgrade Anytime", desc: "Switch to a newer model whenever you need more power.", icon: Zap },
  ];

  const stats = [
    { label: "Active Rentals", value: "2,500+" },
    { label: "Happy Clients", value: "10k+" },
    { label: "Devices Available", value: "500+" },
    { label: "Cities Covered", value: "24" },
  ];

  const [calcDays, setCalcDays] = React.useState(30);
  const [calcDevice, setCalcDevice] = React.useState("laptop");
  const basePrices: Record<string, number> = { laptop: 4500, gaming: 7500, macbook: 6500, monitor: 2500 };
  const totalPrice = basePrices[calcDevice] * (calcDays / 30);

  return (
    <div className="space-y-32 pb-32">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {isAdmin && (
              <div className="flex justify-center mb-4">
                <Button variant="outline" size="sm" onClick={seedData} className="bg-blue-500/10 border-blue-500 text-blue-600">
                  {featuredProducts.length === 0 ? "Seed Initial Inventory" : "Refresh Inventory Data"}
                </Button>
              </div>
            )}
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium border border-blue-100 dark:border-blue-800">
              <Star className="w-4 h-4 mr-2 fill-current" />
              Trusted by 500+ Companies
            </span>
            <h1 className="font-display text-6xl md:text-8xl font-bold tracking-tight leading-[1.1]">
              Rent High Performance <br />
              <span className="text-gradient">Tech in Pune</span>
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              Experience the latest hardware without the upfront cost. 
              Serving Chikali, Dehu, and all of Pune with premium tech rentals.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-3xl mx-auto glass p-2 rounded-full flex items-center shadow-2xl"
          >
            <div className="flex-grow flex items-center px-6 space-x-4">
              <Search className="text-zinc-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by RAM, Processor, GPU..."
                className="w-full bg-transparent border-none focus:ring-0 text-lg placeholder:text-zinc-400"
              />
            </div>
            <Button size="lg" className="rounded-full">
              Explore Now
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="relative h-[400px] md:h-[600px] w-full"
          >
            <img
              src="https://picsum.photos/seed/tech-hero/1200/800"
              alt="High-end tech"
              className="w-full h-full object-cover rounded-[3rem] shadow-2xl border border-white/20"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-12 left-12 text-left space-y-4">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://picsum.photos/seed/user-${i}/100/100`}
                    className="w-12 h-12 rounded-full border-4 border-black"
                    referrerPolicy="no-referrer"
                  />
                ))}
                <div className="w-12 h-12 rounded-full border-4 border-black bg-zinc-800 flex items-center justify-center text-white text-xs font-bold">
                  +10k
                </div>
              </div>
              <p className="text-white font-medium">Joined by 10,000+ happy renters</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div className="space-y-4">
            <h2 className="font-display text-4xl font-bold tracking-tight">Browse Categories</h2>
            <p className="text-zinc-600 dark:text-zinc-400">Find the perfect device for your specific needs.</p>
          </div>
          <Link to="/rentals">
            <Button variant="outline" className="rounded-full">
              View All <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              whileHover={{ y: -8 }}
              className="group"
            >
              <Link to={cat.path}>
                <Card className="p-8 text-center space-y-6 cursor-pointer hover:border-blue-500 transition-colors">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <cat.icon className="w-8 h-8 text-zinc-900 dark:text-white" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg">{cat.name}</h3>
                    <p className="text-sm text-zinc-500">{cat.count} Devices</p>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div className="space-y-4">
            <h2 className="font-display text-4xl font-bold tracking-tight">Featured Devices</h2>
            <p className="text-zinc-600 dark:text-zinc-400">Our most popular high-performance machines.</p>
          </div>
          <Link to="/rentals">
            <Button variant="ghost" className="rounded-full">
              Explore Inventory <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {loading ? (
            Array(3).fill(0).map((_, i) => (
              <Card key={i} className="h-[400px] animate-pulse bg-zinc-100 dark:bg-zinc-900" />
            ))
          ) : featuredProducts.length === 0 ? (
            <div className="col-span-full py-20 text-center space-y-4 bg-zinc-50 dark:bg-zinc-900/50 rounded-[2rem]">
              <Search className="w-12 h-12 text-zinc-300 mx-auto" />
              <div className="space-y-2">
                <p className="text-zinc-500 font-medium">No featured devices available yet.</p>
                {!isAdmin && (
                  <p className="text-sm text-zinc-400">Please check back soon or contact support.</p>
                )}
              </div>
            </div>
          ) : (
            featuredProducts.map((product) => (
              <motion.div
                key={product.id}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Card className="h-full flex flex-col overflow-hidden hover:shadow-2xl transition-all duration-500">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 glass px-2 py-1 rounded-lg flex items-center space-x-1">
                      <Star className="w-3 h-3 text-yellow-500 fill-current" />
                      <span className="text-[10px] font-bold">{product.rating}</span>
                    </div>
                  </div>
                  <div className="p-8 flex-grow flex flex-col space-y-4">
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">{product.brand}</span>
                      <h3 className="font-display font-bold text-xl leading-tight group-hover:text-blue-600 transition-colors">
                        {product.name}
                      </h3>
                    </div>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-zinc-100 dark:border-zinc-800">
                      <div className="text-blue-600 font-display font-bold text-xl">
                        ₹{product.price}<span className="text-zinc-400 text-xs font-normal">/mo</span>
                      </div>
                      <Link to={`/rentals/${product.id}`}>
                        <Button size="sm" className="rounded-xl">Rent Now</Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))
          )}
        </div>
      </section>

      {/* Features */}
      <section className="bg-zinc-50 dark:bg-zinc-900/50 py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="font-display text-5xl font-bold tracking-tight leading-tight">
                  Why Choose <br />
                  <span className="text-blue-600">Rohan's Tech Rentals?</span>
                </h2>
                <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  We provide more than just hardware. We provide a seamless 
                  experience that lets you focus on what matters most.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {features.map((feature) => (
                  <div key={feature.title} className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-white dark:bg-zinc-800 shadow-sm flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="font-bold text-lg">{feature.title}</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-blue-600/20 blur-3xl rounded-full" />
              <img
                src="https://picsum.photos/seed/tech-features/800/1000"
                alt="Tech features"
                className="relative rounded-[3rem] shadow-2xl border border-white/20"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Calculator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="p-12 lg:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/5 -skew-x-12 translate-x-1/4" />
          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="font-display text-4xl font-bold tracking-tight">
                Instant Pricing Calculator
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400">
                Estimate your rental cost in seconds. No hidden fees, no surprises.
              </p>
              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-sm font-medium uppercase tracking-wider text-zinc-500">Device Type</label>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.keys(basePrices).map((device) => (
                      <button
                        key={device}
                        onClick={() => setCalcDevice(device)}
                        className={cn(
                          "px-4 py-3 rounded-xl border text-sm font-medium transition-all",
                          calcDevice === device
                            ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white"
                            : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-400"
                        )}
                      >
                        {device.charAt(0).toUpperCase() + device.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-medium uppercase tracking-wider text-zinc-500">Duration (Days)</label>
                  <input
                    type="range"
                    min="1"
                    max="365"
                    value={calcDays}
                    onChange={(e) => setCalcDays(parseInt(e.target.value))}
                    className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-sm font-medium">
                    <span>1 Day</span>
                    <span className="text-blue-600">{calcDays} Days</span>
                    <span>1 Year</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="glass p-12 rounded-[2rem] text-center space-y-8">
              <div className="space-y-2">
                <p className="text-zinc-500 font-medium">Estimated Monthly Price</p>
                <div className="text-6xl font-display font-bold">
                  ₹{totalPrice.toLocaleString('en-IN')}
                </div>
              </div>
              <ul className="space-y-4 text-left">
                {["Free Delivery & Pickup", "24/7 Technical Support", "Damage Protection Included"].map((item) => (
                  <li key={item} className="flex items-center space-x-3 text-sm font-medium">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" className="w-full rounded-2xl">
                Rent This Device
              </Button>
            </div>
          </div>
        </Card>
      </section>

      {/* About the Owner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="absolute -inset-4 bg-blue-600/10 blur-3xl rounded-full" />
            <img
              src="https://picsum.photos/seed/rohan/800/800"
              alt="Rohan Khandagale"
              className="relative rounded-[3rem] shadow-2xl border border-white/20 aspect-square object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="order-1 lg:order-2 space-y-8">
            <div className="space-y-4">
              <span className="text-blue-600 font-bold uppercase tracking-widest text-xs">Meet the Owner</span>
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">Rohan Khandagale</h2>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                "My mission is to provide high-performance tech to everyone in Pune without the burden of high upfront costs. 
                Whether you're a student, a professional, or a growing business, we have the right hardware to fuel your success."
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Direct Contact</p>
                  <p className="font-bold">+91 9579717983 (WhatsApp)</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                  <Truck className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Location</p>
                  <p className="font-bold">Chikali, Pune (Near Dehu)</p>
                </div>
              </div>
            </div>
            <Link to="/support">
              <Button size="lg" className="rounded-full mt-4">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center space-y-2">
              <div className="text-5xl font-display font-bold text-gradient">{stat.value}</div>
              <p className="text-zinc-500 font-medium uppercase tracking-widest text-xs">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-black dark:bg-white rounded-[3rem] p-12 lg:p-24 text-center space-y-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.2),transparent_70%)]" />
          <div className="relative space-y-6">
            <h2 className="font-display text-5xl md:text-7xl font-bold text-white dark:text-black tracking-tight">
              Ready to Upgrade Your <br /> Tech Stack?
            </h2>
            <p className="text-zinc-400 dark:text-zinc-600 text-xl max-w-2xl mx-auto">
              Join thousands of professionals who trust Rohan's Tech Rentals for their 
              high-performance computing needs in Pune.
            </p>
          </div>
          <div className="relative flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button size="lg" className="w-full sm:w-auto bg-white text-black dark:bg-black dark:text-white rounded-full">
              Get Started Now
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto border-zinc-700 text-white dark:border-zinc-300 dark:text-black rounded-full">
              Contact Sales
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
