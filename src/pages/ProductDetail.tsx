import { motion } from "motion/react";
import { 
  Star, 
  Cpu, 
  MemoryStick as Memory, 
  HardDrive, 
  Monitor,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Calendar,
  Truck,
  ArrowLeft,
  Share2,
  Heart,
  Info
} from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { Link, useParams } from "react-router-dom";
import * as React from "react";
import { cn } from "@/src/lib/utils";
import { format, addDays } from "date-fns";

import { 
  doc, 
  onSnapshot 
} from "firebase/firestore";
import { db } from "../firebase";
import { OperationType, handleFirestoreError } from "../contexts/FirebaseContext";

export function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const [selectedPlan, setSelectedPlan] = React.useState("monthly");
  const [startDate, setStartDate] = React.useState(new Date());
  const [duration, setDuration] = React.useState(30);

  React.useEffect(() => {
    if (!id) return;
    const docRef = doc(db, "products", id);
    const unsubscribe = onSnapshot(docRef, (doc) => {
      if (doc.exists()) {
        setProduct({ id: doc.id, ...doc.data() });
      }
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, `products/${id}`);
    });

    return () => unsubscribe();
  }, [id]);

  const [activeImage, setActiveImage] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (product?.image) {
      setActiveImage(product.image);
    }
  }, [product]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-4">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <Link to="/rentals">
          <Button>Back to Rentals</Button>
        </Link>
      </div>
    );
  }

  const images = [product.image, ...(product.images || [])];
  const displayImage = activeImage || product.image;

  const plans = [
    { id: "daily", name: "Daily", price: 500, unit: "day" },
    { id: "weekly", name: "Weekly", price: 2500, unit: "week" },
    { id: "monthly", name: "Monthly", price: 4500, unit: "month" },
    { id: "yearly", name: "Yearly", price: 45000, unit: "year" },
  ];

  const totalPrice = selectedPlan === "daily" ? plans[0].price * duration : 
                    selectedPlan === "weekly" ? plans[1].price * (duration / 7) :
                    selectedPlan === "monthly" ? plans[2].price * (duration / 30) :
                    plans[3].price * (duration / 365);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
      <div className="flex items-center justify-between">
        <Link to="/rentals">
          <Button variant="ghost" className="rounded-full">
            <ArrowLeft className="mr-2 w-4 h-4" /> Back to Rentals
          </Button>
        </Link>
        <div className="flex space-x-2">
          <Button variant="outline" size="icon" className="rounded-full">
            <Share2 className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" className="rounded-full">
            <Heart className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Product Gallery */}
        <div className="space-y-6">
          <motion.div
            layoutId="active-image"
            className="aspect-[4/3] rounded-[2.5rem] overflow-hidden border border-zinc-100 dark:border-zinc-800 shadow-2xl"
          >
            <img
              src={displayImage}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="grid grid-cols-4 gap-4">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(img)}
                className={cn(
                  "aspect-square rounded-2xl overflow-hidden border-2 transition-all",
                  displayImage === img ? "border-blue-600 scale-95" : "border-transparent hover:border-zinc-300 dark:hover:border-zinc-700"
                )}
              >
                <img src={img} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-10">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-widest">
                {product.brand}
              </span>
              <div className="flex items-center space-x-1 text-yellow-500">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-sm font-bold text-zinc-900 dark:text-white">{product.rating}</span>
                <span className="text-sm text-zinc-500">({product.reviews} reviews)</span>
              </div>
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              {product.name}
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              The most powerful MacBook Pro ever. With the blazing-fast M3 Max chip, 
              it's built for those who demand the absolute best in performance and efficiency.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {Object.entries(product.specs).slice(0, 4).map(([key, value]) => (
              <div key={key} className="space-y-1">
                <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">{key}</p>
                <p className="text-sm font-medium">{value}</p>
              </div>
            ))}
          </div>

          {/* Performance Ratings */}
          {product.performance && Object.keys(product.performance).length > 0 && (
            <div className="space-y-6">
              <h3 className="font-display font-bold text-lg">Performance Rating</h3>
              <div className="space-y-4">
                {Object.entries(product.performance).map(([key, value]) => (
                  <div key={key} className="space-y-2">
                    <div className="flex justify-between text-xs font-medium uppercase tracking-wider">
                      <span>{key}</span>
                      <span>{value}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${value}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-blue-600 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Rental Plans */}
          <div className="space-y-8 pt-8 border-t border-zinc-100 dark:border-zinc-800">
            <div className="space-y-4">
              <h3 className="font-display font-bold text-lg">Choose Rental Plan</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {plans.map((plan) => (
                  <button
                    key={plan.id}
                    onClick={() => setSelectedPlan(plan.id)}
                    className={cn(
                      "p-4 rounded-2xl border text-center transition-all",
                      selectedPlan === plan.id
                        ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white"
                        : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-400"
                    )}
                  >
                    <p className="text-[10px] uppercase tracking-widest font-bold opacity-60">{plan.name}</p>
                    <p className="text-lg font-bold">₹{plan.price}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="glass p-8 rounded-[2rem] space-y-8">
              <div className="flex justify-between items-end">
                <div className="space-y-1">
                  <p className="text-zinc-500 text-sm font-medium">Total Price</p>
                  <div className="text-4xl font-display font-bold">₹{totalPrice.toLocaleString('en-IN')}</div>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-zinc-500 text-xs font-medium">Refundable Deposit</p>
                  <p className="text-lg font-bold text-emerald-500">₹5,000.00</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-sm text-zinc-600 dark:text-zinc-400">
                  <Truck className="w-4 h-4 text-blue-600" />
                  <span>Free delivery by {format(addDays(new Date(), 1), "MMM do")}</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-zinc-600 dark:text-zinc-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>Comprehensive damage protection included</span>
                </div>
              </div>
              <Link to="/checkout" className="block">
                <Button size="lg" className="w-full rounded-2xl">
                  Rent Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Full Specs Table */}
      <section className="space-y-12">
        <h2 className="font-display text-3xl font-bold tracking-tight">Technical Specifications</h2>
        <Card className="overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-zinc-100 dark:divide-zinc-800">
            {Object.entries(product.specs).map(([key, value], i) => (
              <div key={key} className={cn(
                "p-8 flex justify-between items-center",
                i % 2 === 0 ? "bg-zinc-50/50 dark:bg-zinc-900/30" : ""
              )}>
                <span className="text-sm font-bold uppercase tracking-widest text-zinc-500">{key}</span>
                <span className="text-sm font-medium text-right max-w-[60%]">{value}</span>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: Zap, title: "Peak Performance", desc: "Every device is tested and benchmarked before delivery." },
          { icon: ShieldCheck, title: "Secure & Clean", desc: "All devices are factory reset and physically sanitized." },
          { icon: Info, title: "24/7 Support", desc: "Dedicated technical support for the entire rental duration." },
        ].map((f) => (
          <Card key={f.title} className="p-8 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
              <f.icon className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-bold text-lg">{f.title}</h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">{f.desc}</p>
          </Card>
        ))}
      </section>
    </div>
  );
}
