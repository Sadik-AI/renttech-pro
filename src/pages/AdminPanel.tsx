import { motion } from "motion/react";
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Plus, 
  Search, 
  MoreVertical, 
  TrendingUp, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight,
  Filter,
  Download,
  Settings,
  Bell,
  User,
  LogOut,
  CheckCircle2,
  AlertCircle,
  Clock
} from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { Link } from "react-router-dom";
import * as React from "react";
import { cn } from "@/src/lib/utils";

import { 
  collection, 
  onSnapshot, 
  addDoc, 
  deleteDoc, 
  doc, 
  updateDoc,
  query,
  orderBy
} from "firebase/firestore";
import { db } from "../firebase";
import { useFirebase, OperationType, handleFirestoreError } from "../contexts/FirebaseContext";

export function AdminPanel() {
  const { isAdmin } = useFirebase();
  const [activeTab, setActiveTab] = React.useState("overview");
  const [products, setProducts] = React.useState<any[]>([]);
  const [isAddingProduct, setIsAddingProduct] = React.useState(false);
  const [newProduct, setNewProduct] = React.useState({
    name: "",
    brand: "",
    category: "laptops",
    price: 0,
    available: true,
    image: "https://picsum.photos/seed/tech/800/600",
    specs: { cpu: "", ram: "", storage: "", gpu: "", screen: "" },
    rating: 4.5,
    reviews: 0
  });

  React.useEffect(() => {
    const q = query(collection(db, "products"), orderBy("name"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setProducts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, "products");
    });
    return () => unsubscribe();
  }, []);

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "products"), newProduct);
      setIsAddingProduct(false);
      setNewProduct({
        name: "",
        brand: "",
        category: "laptops",
        price: 0,
        available: true,
        image: "https://picsum.photos/seed/tech/800/600",
        specs: { cpu: "", ram: "", storage: "", gpu: "", screen: "" },
        rating: 4.5,
        reviews: 0
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, "products");
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await deleteDoc(doc(db, "products", id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `products/${id}`);
      }
    }
  };

  const sidebarLinks = [
    { id: "overview", name: "Overview", icon: LayoutDashboard },
    { id: "inventory", name: "Inventory", icon: Package },
    { id: "orders", name: "Orders", icon: ShoppingCart },
    { id: "customers", name: "Customers", icon: Users },
    { id: "pricing", name: "Pricing Plans", icon: DollarSign },
    { id: "settings", name: "Settings", icon: Settings },
  ];

  const stats = [
    { label: "Total Revenue", value: "$42,500", change: "+12.5%", trend: "up" },
    { label: "Active Rentals", value: "156", change: "+8.2%", trend: "up" },
    { label: "New Customers", value: "24", change: "-2.4%", trend: "down" },
    { label: "Pending Returns", value: "12", change: "+4.1%", trend: "up" },
  ];

  if (!isAdmin) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-4">
        <h2 className="text-2xl font-bold">Access Denied</h2>
        <p>You must be an administrator to view this page.</p>
        <Link to="/">
          <Button>Back to Home</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar */}
        <aside className="lg:w-64 space-y-8">
          <div className="flex items-center space-x-4 px-4">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
              <Settings className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-sm">Rohan Khandagale</h3>
              <p className="text-xs text-zinc-500">Shop Owner & Admin</p>
            </div>
          </div>

          <nav className="space-y-1">
            {sidebarLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id)}
                className={cn(
                  "w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                  activeTab === link.id
                    ? "bg-black text-white dark:bg-white dark:text-black shadow-lg"
                    : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                )}
              >
                <link.icon className="w-5 h-5" />
                <span>{link.name}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <div className="flex-grow space-y-12">
          <div className="flex justify-between items-center">
            <h1 className="font-display text-3xl font-bold tracking-tight capitalize">
              {activeTab}
            </h1>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" /> Export
              </Button>
              {activeTab === "inventory" && (
                <Button variant="primary" size="sm" onClick={() => setIsAddingProduct(true)}>
                  <Plus className="w-4 h-4 mr-2" /> Add New
                </Button>
              )}
            </div>
          </div>

          {isAddingProduct && (
            <Card className="p-8 space-y-6">
              <h3 className="text-xl font-bold">Add New Product</h3>
              <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Product Name</label>
                  <input
                    type="text"
                    className="w-full p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Brand</label>
                  <input
                    type="text"
                    className="w-full p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent"
                    value={newProduct.brand}
                    onChange={(e) => setNewProduct({ ...newProduct, brand: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Category</label>
                  <select
                    className="w-full p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent"
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                  >
                    <option value="laptops">Laptops</option>
                    <option value="gaming">Gaming PCs</option>
                    <option value="macbooks">MacBooks</option>
                    <option value="monitors">Monitors</option>
                    <option value="workstations">Workstations</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Monthly Price</label>
                  <input
                    type="number"
                    className="w-full p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
                    required
                  />
                </div>
                <div className="md:col-span-2 flex justify-end space-x-4">
                  <Button variant="ghost" onClick={() => setIsAddingProduct(false)}>Cancel</Button>
                  <Button type="submit">Save Product</Button>
                </div>
              </form>
            </Card>
          )}

          {activeTab === "overview" && (
            <div className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                  <Card key={stat.label} className="p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">{stat.label}</p>
                      <div className={cn(
                        "flex items-center text-[10px] font-bold",
                        stat.trend === "up" ? "text-emerald-500" : "text-red-500"
                      )}>
                        {stat.change}
                        {stat.trend === "up" ? <ArrowUpRight className="w-3 h-3 ml-0.5" /> : <ArrowDownRight className="w-3 h-3 ml-0.5" />}
                      </div>
                    </div>
                    <p className="text-3xl font-display font-bold">{stat.value}</p>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === "inventory" && (
            <div className="space-y-6">
              <Card className="overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-zinc-50 dark:bg-zinc-900/50 border-b border-zinc-100 dark:border-zinc-800">
                    <tr>
                      <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-zinc-500">Device</th>
                      <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-zinc-500">Category</th>
                      <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-zinc-500">Status</th>
                      <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-zinc-500">Price</th>
                      <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-zinc-500 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {products.map((item) => (
                      <tr key={item.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/30 transition-colors">
                        <td className="px-8 py-6">
                          <div className="flex items-center space-x-4">
                            <img src={item.image} className="w-10 h-10 rounded-lg object-cover" />
                            <div className="space-y-1">
                              <p className="font-bold text-sm">{item.name}</p>
                              <p className="text-[10px] text-zinc-500 font-medium uppercase tracking-widest">{item.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6 text-sm text-zinc-500">{item.category}</td>
                        <td className="px-8 py-6">
                          <span className={cn(
                            "px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                            item.available ? "bg-emerald-100 text-emerald-600" : "bg-red-100 text-red-600"
                          )}>
                            {item.available ? "Available" : "Rented"}
                          </span>
                        </td>
                        <td className="px-8 py-6 font-bold text-sm">${item.price}/mo</td>
                        <td className="px-8 py-6 text-right">
                          <div className="flex justify-end space-x-2">
                            <Button variant="ghost" size="icon" onClick={() => handleDeleteProduct(item.id)}>
                              <MoreVertical className="w-5 h-5" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
