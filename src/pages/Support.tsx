import { motion } from "motion/react";
import { 
  MessageSquare, 
  Mail, 
  Phone, 
  HelpCircle, 
  ArrowRight,
  Search,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import * as React from "react";

export function Support() {
  const faqs = [
    { q: "What types of laptops do you offer?", a: "We offer a wide range of laptops including the latest MacBook Pros (M3 Max), Dell XPS series, Lenovo ThinkPads, and high-end gaming laptops from Razer and Alienware." },
    { q: "Do you provide desktop PCs and workstations?", a: "Yes, we have powerful gaming desktops like the Alienware Aurora and professional workstations like the Lenovo ThinkStation and Mac Studio for heavy computing tasks." },
    { q: "Can I rent accessories like monitors and keyboards?", a: "Absolutely! We have a full range of accessories including 4K OLED monitors, mechanical keyboards, ergonomic mice, and high-fidelity headsets." },
    { q: "What happens if I damage the device?", a: "All our rentals include comprehensive damage protection. Minor wear and tear is covered. For major damage, our support team will guide you through the repair process." },
    { q: "Can I upgrade my device during the rental?", a: "Yes! You can upgrade to a newer or more powerful model at any time. We'll swap the devices and adjust your monthly plan accordingly." },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-32">
      {/* Hero */}
      <div className="text-center space-y-8">
        <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight">How can we help?</h1>
        <div className="max-w-2xl mx-auto relative">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-400 w-6 h-6" />
          <input
            type="text"
            placeholder="Search help articles, guides, and more..."
            className="w-full pl-16 pr-6 py-5 rounded-[2rem] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xl focus:ring-2 focus:ring-blue-500 transition-all text-lg"
          />
        </div>
      </div>

      {/* Contact Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: MessageSquare, title: "Owner", desc: "Rohan Khandagale", action: "Contact Rohan" },
          { icon: Mail, title: "Email Support", desc: "support@renttechpro.com", action: "Send Email" },
          { icon: Phone, title: "Phone Support", desc: "+91 9579717983 (WhatsApp)", action: "Call Now" },
        ].map((item) => (
          <Card key={item.title} className="p-12 space-y-6 text-center group hover:border-blue-500 transition-colors">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center group-hover:scale-110 transition-transform">
              <item.icon className="w-8 h-8 text-blue-600" />
            </div>
            <div className="space-y-2">
              <h3 className="font-display font-bold text-xl">{item.title}</h3>
              <p className="text-zinc-600 dark:text-zinc-400">{item.desc}</p>
            </div>
            <Button variant="outline" className="w-full rounded-xl">{item.action}</Button>
          </Card>
        ))}
      </div>

      {/* Location */}
      <section className="max-w-4xl mx-auto text-center space-y-8">
        <h2 className="font-display text-3xl font-bold tracking-tight">Visit Our Store</h2>
        <Card className="p-12 space-y-6">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-blue-600" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold">Chikali, Pune</h3>
              <p className="text-zinc-600 dark:text-zinc-400 max-w-md mx-auto">
                Located near Dehu, Chikali, Pune. Visit us for on-site hardware inspections and instant rentals.
              </p>
            </div>
            <div className="pt-4">
              <p className="font-medium text-zinc-900 dark:text-white">Contact: +91 9579717983 (WhatsApp)</p>
              <p className="text-sm text-zinc-500">Open 10:00 AM - 8:00 PM</p>
            </div>
          </div>
        </Card>
      </section>

      {/* FAQs */}
      <section className="space-y-12">
        <h2 className="font-display text-3xl font-bold tracking-tight text-center">Frequently Asked Questions</h2>
        <div className="max-w-3xl mx-auto space-y-6">
          {faqs.map((faq, i) => (
            <Card key={i} className="p-8 space-y-4">
              <h4 className="font-bold text-lg flex items-center">
                <HelpCircle className="w-5 h-5 mr-3 text-blue-600" />
                {faq.q}
              </h4>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed pl-8">{faq.a}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <Card className="p-12 lg:p-20 bg-black dark:bg-white text-white dark:text-black text-center space-y-8 rounded-[3rem] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.2),transparent_70%)]" />
        <div className="relative space-y-4">
          <h2 className="font-display text-4xl font-bold tracking-tight">Still have questions?</h2>
          <p className="text-zinc-400 dark:text-zinc-600 max-w-md mx-auto">
            Our team of technical experts is available 24/7 to help you with 
            any hardware or rental queries.
          </p>
        </div>
        <div className="relative">
          <Button size="lg" className="bg-white text-black dark:bg-black dark:text-white rounded-full">
            Contact Support Team
          </Button>
        </div>
      </Card>
    </div>
  );
}
