import { motion } from "motion/react";
import { 
  Laptop, 
  Users, 
  ShieldCheck, 
  Zap, 
  MapPin, 
  Phone, 
  Mail,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { Link } from "react-router-dom";
import * as React from "react";

export function About() {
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
              Our Story & <br />
              <span className="text-gradient">Mission</span>
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              Empowering Pune with high-performance technology. Founded by Rohan Khandagale, 
              we're on a mission to make premium hardware accessible to everyone.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Owner Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-blue-600/20 blur-3xl rounded-full" />
            <img
              src="https://picsum.photos/seed/rohan-about/800/1000"
              alt="Rohan Khandagale"
              className="relative rounded-[3rem] shadow-2xl border border-white/20"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="font-display text-5xl font-bold tracking-tight">Meet Rohan Khandagale</h2>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Rohan Khandagale is a tech enthusiast and entrepreneur based in Pune. 
                With a deep understanding of the local market and a passion for high-end hardware,
                he founded RentTech Pro to bridge the gap between expensive tech and those who need it.
              </p>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Located in Chikali, Pune (near Dehu), Rohan has built a reputation for providing 
                reliable, high-performance computing solutions with a personal touch.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg">Local Presence</h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm">Chikali, Pune (Near Dehu)</p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg">Direct Support</h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm">+91 9579717983 (WhatsApp)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-zinc-50 dark:bg-zinc-900/50 py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-20">
            <h2 className="font-display text-4xl font-bold tracking-tight">Our Core Values</h2>
            <p className="text-zinc-600 dark:text-zinc-400">The principles that drive everything we do.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: "Trust & Reliability", desc: "Every device is rigorously tested and maintained to ensure peak performance." },
              { icon: Zap, title: "Speed & Efficiency", desc: "Same-day delivery and instant support to keep your projects moving." },
              { icon: Users, title: "Community First", desc: "Supporting local students, professionals, and businesses in Pune." },
            ].map((value) => (
              <Card key={value.title} className="p-12 space-y-6 text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-white dark:bg-zinc-800 shadow-sm flex items-center justify-center">
                  <value.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-display font-bold text-xl">{value.title}</h3>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{value.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-black dark:bg-white rounded-[3rem] p-12 lg:p-24 text-center space-y-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.2),transparent_70%)]" />
          <div className="relative space-y-6">
            <h2 className="font-display text-5xl font-bold text-white dark:text-black tracking-tight">
              Join the Tech Revolution
            </h2>
            <p className="text-zinc-400 dark:text-zinc-600 text-xl max-w-2xl mx-auto">
              Experience the power of high-end hardware today. 
              Contact Rohan for a personalized rental plan.
            </p>
          </div>
          <div className="relative">
            <Link to="/rentals">
              <Button size="lg" className="bg-white text-black dark:bg-black dark:text-white rounded-full">
                Explore Inventory
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
