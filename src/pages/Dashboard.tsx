import { motion } from "motion/react";
import { 
  Laptop, 
  Calendar, 
  Clock, 
  FileText, 
  Zap, 
  MessageSquare, 
  ChevronRight, 
  CreditCard,
  Settings,
  LogOut,
  Bell,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { Link } from "react-router-dom";
import * as React from "react";
import { cn } from "@/src/lib/utils";

export function Dashboard() {
  const [activeTab, setActiveTab] = React.useState("rentals");

  const rentals = [
    {
      id: "R-1024",
      device: "MacBook Pro 16-inch M3 Max",
      status: "active",
      returnDate: "2026-04-15",
      monthlyPrice: 150,
      image: "https://picsum.photos/seed/mac-1/200/200",
    },
    {
      id: "R-1025",
      device: "ASUS ROG Swift PG32UCDM",
      status: "pending",
      returnDate: "2026-05-20",
      monthlyPrice: 60,
      image: "https://picsum.photos/seed/asus-monitor/200/200",
    },
  ];

  const invoices = [
    { id: "INV-2024-001", date: "2026-03-01", amount: 210.00, status: "paid" },
    { id: "INV-2024-002", date: "2026-02-01", amount: 150.00, status: "paid" },
    { id: "INV-2024-003", date: "2026-01-01", amount: 150.00, status: "paid" },
  ];

  const sidebarLinks = [
    { id: "rentals", name: "My Rentals", icon: Laptop },
    { id: "returns", name: "Upcoming Returns", icon: Clock },
    { id: "invoices", name: "Invoices", icon: FileText },
    { id: "upgrade", name: "Upgrade Device", icon: Zap },
    { id: "support", name: "Support Tickets", icon: MessageSquare },
    { id: "settings", name: "Settings", icon: Settings },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar */}
        <aside className="lg:w-64 space-y-8">
          <div className="flex items-center space-x-4 px-4">
            <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xl">
              JD
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-sm">John Doe</h3>
              <p className="text-xs text-zinc-500">Premium Member</p>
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
            <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all">
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <div className="flex-grow space-y-12">
          <div className="flex justify-between items-center">
            <h1 className="font-display text-3xl font-bold tracking-tight capitalize">
              {activeTab.replace("-", " ")}
            </h1>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="icon" className="rounded-full relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-zinc-950" />
              </Button>
              <Button variant="primary" size="sm">
                New Rental
              </Button>
            </div>
          </div>

          {activeTab === "rentals" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 space-y-2 bg-blue-600 text-white border-none">
                  <p className="text-xs font-medium uppercase tracking-widest opacity-80">Active Devices</p>
                  <p className="text-4xl font-display font-bold">02</p>
                </Card>
                <Card className="p-6 space-y-2">
                  <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">Next Payment</p>
                  <p className="text-4xl font-display font-bold">$210.00</p>
                  <p className="text-xs text-zinc-500">Due on April 1st</p>
                </Card>
                <Card className="p-6 space-y-2">
                  <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">Total Savings</p>
                  <p className="text-4xl font-display font-bold text-emerald-500">$1,250</p>
                  <p className="text-xs text-zinc-500">Compared to buying</p>
                </Card>
              </div>

              <div className="space-y-4">
                <h3 className="font-display font-bold text-lg">Active Rentals</h3>
                <div className="grid grid-cols-1 gap-4">
                  {rentals.map((rental) => (
                    <Card key={rental.id} className="p-6 hover:border-blue-500 transition-colors group">
                      <div className="flex flex-col md:flex-row items-center gap-8">
                        <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                          <img src={rental.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div className="flex-grow space-y-2 text-center md:text-left">
                          <div className="flex flex-col md:flex-row md:items-center gap-2">
                            <h4 className="font-bold text-lg">{rental.device}</h4>
                            <span className={cn(
                              "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest inline-block",
                              rental.status === "active" ? "bg-emerald-100 text-emerald-600" : "bg-yellow-100 text-yellow-600"
                            )}>
                              {rental.status}
                            </span>
                          </div>
                          <div className="flex flex-wrap justify-center md:justify-start gap-6 text-sm text-zinc-500">
                            <div className="flex items-center space-x-2">
                              <Calendar className="w-4 h-4" />
                              <span>Return: {rental.returnDate}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <CreditCard className="w-4 h-4" />
                              <span>${rental.monthlyPrice}/mo</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <FileText className="w-4 h-4" />
                              <span>ID: {rental.id}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">Manage</Button>
                          <Button variant="primary" size="sm">Upgrade</Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "invoices" && (
            <Card className="overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-zinc-50 dark:bg-zinc-900/50 border-b border-zinc-100 dark:border-zinc-800">
                  <tr>
                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-zinc-500">Invoice ID</th>
                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-zinc-500">Date</th>
                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-zinc-500">Amount</th>
                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-zinc-500">Status</th>
                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-zinc-500 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/30 transition-colors">
                      <td className="px-8 py-6 font-medium text-sm">{inv.id}</td>
                      <td className="px-8 py-6 text-sm text-zinc-500">{inv.date}</td>
                      <td className="px-8 py-6 font-bold text-sm">${inv.amount.toFixed(2)}</td>
                      <td className="px-8 py-6">
                        <span className="px-2 py-1 rounded-full bg-emerald-100 text-emerald-600 text-[10px] font-bold uppercase tracking-widest">
                          {inv.status}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <Button variant="ghost" size="sm">Download</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          )}

          {activeTab === "support" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="p-8 space-y-6">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-lg">Live Chat</h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">Get instant help from our technical experts.</p>
                  </div>
                  <Button variant="outline" className="w-full">Start Chat</Button>
                </Card>
                <Card className="p-8 space-y-6">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center">
                    <AlertCircle className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-lg">Create Ticket</h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">For hardware issues or specific requests.</p>
                  </div>
                  <Button variant="outline" className="w-full">Open Ticket</Button>
                </Card>
              </div>

              <div className="space-y-4">
                <h3 className="font-display font-bold text-lg">Recent Tickets</h3>
                <Card className="p-8 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-zinc-300" />
                  </div>
                  <p className="text-zinc-500 font-medium">No active support tickets</p>
                </Card>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
