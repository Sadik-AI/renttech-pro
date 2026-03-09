import { motion } from "motion/react";
import { 
  Building2, 
  Users, 
  Zap, 
  ShieldCheck, 
  Globe, 
  Headphones,
  CheckCircle2,
  ArrowRight,
  Laptop,
  Monitor
} from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import * as React from "react";

export function Corporate() {
  return (
    <div className="space-y-32 pb-32">
      {/* Hero */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <h1 className="font-display text-6xl md:text-8xl font-bold tracking-tight leading-[1.1]">
              Enterprise Tech <br />
              <span className="text-gradient">Solutions</span>
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              Scale your team's productivity with high-performance hardware on demand. 
              Serving businesses across Pune, Chikali, and Dehu with dedicated local support.
            </p>
          </motion.div>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button size="lg" className="rounded-full">
              Contact Sales
            </Button>
            <Button variant="outline" size="lg" className="rounded-full">
              View Case Studies
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: Laptop, title: "Enterprise Laptops", desc: "Latest MacBook Pro, ThinkPad, and Dell XPS models for your mobile workforce." },
            { icon: Users, title: "Team Workstations", desc: "High-end desktop PCs and workstations for developers, designers, and engineers." },
            { icon: Monitor, title: "Full Office Setup", desc: "Complete bundles including monitors, keyboards, mice, and ergonomic accessories." },
          ].map((item) => (
            <Card key={item.title} className="p-12 space-y-6 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                <item.icon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-display font-bold text-xl">{item.title}</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{item.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Features List */}
      <section className="bg-zinc-50 dark:bg-zinc-900/50 py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <h2 className="font-display text-5xl font-bold tracking-tight">
                Built for Modern <br />
                <span className="text-blue-600">Workforces</span>
              </h2>
              <div className="space-y-8">
                {[
                  "Local asset tracking and management",
                  "On-site technical support in Pune",
                  "Flexible lease-to-own options",
                  "Custom software pre-installation",
                  "Same-day delivery in Chikali & Dehu",
                ].map((feature) => (
                  <div key={feature} className="flex items-center space-x-4">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    </div>
                    <span className="font-medium">{feature}</span>
                  </div>
                ))}
              </div>
              <Button size="lg" className="rounded-full">
                Download Brochure <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <img src="https://picsum.photos/seed/corp-1/600/800" className="rounded-3xl shadow-xl" referrerPolicy="no-referrer" />
              <img src="https://picsum.photos/seed/corp-2/600/800" className="rounded-3xl shadow-xl mt-12" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
