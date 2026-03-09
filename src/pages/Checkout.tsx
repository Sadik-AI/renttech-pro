import { motion } from "motion/react";
import { 
  CreditCard, 
  Truck, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowLeft,
  Lock,
  Info
} from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { Link, useNavigate } from "react-router-dom";
import * as React from "react";
import { cn } from "@/src/lib/utils";

export function Checkout() {
  const navigate = useNavigate();
  const [step, setStep] = React.useState(1);

  const product = {
    name: "MacBook Pro 16-inch M3 Max",
    price: 150,
    deposit: 200,
    tax: 12.50,
  };

  const total = product.price + product.deposit + product.tax;

  const handleComplete = () => {
    // In a real app, process payment
    setStep(3);
    setTimeout(() => {
      navigate("/dashboard");
    }, 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="flex items-center justify-between">
          <Link to="/rentals/1">
            <Button variant="ghost" className="rounded-full">
              <ArrowLeft className="mr-2 w-4 h-4" /> Back to Product
            </Button>
          </Link>
          <div className="flex items-center space-x-2 text-zinc-500">
            <Lock className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-widest">Secure Checkout</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            {/* Steps */}
            <div className="flex items-center justify-between px-4">
              {[
                { id: 1, name: "Shipping" },
                { id: 2, name: "Payment" },
                { id: 3, name: "Success" },
              ].map((s) => (
                <div key={s.id} className="flex flex-col items-center space-y-2">
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all",
                    step >= s.id ? "bg-black text-white dark:bg-white dark:text-black" : "bg-zinc-100 text-zinc-400"
                  )}>
                    {step > s.id ? <CheckCircle2 className="w-5 h-5" /> : s.id}
                  </div>
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-widest",
                    step >= s.id ? "text-zinc-900 dark:text-white" : "text-zinc-400"
                  )}>
                    {s.name}
                  </span>
                </div>
              ))}
            </div>

            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-8"
              >
                <h2 className="font-display text-2xl font-bold">Shipping Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Full Name</label>
                    <input type="text" className="w-full p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Email Address</label>
                    <input type="email" className="w-full p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900" placeholder="john@example.com" />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Delivery Address</label>
                    <textarea className="w-full p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 h-32" placeholder="123 Tech Street, Silicon Valley, CA" />
                  </div>
                </div>
                <Button size="lg" className="w-full rounded-2xl" onClick={() => setStep(2)}>
                  Continue to Payment
                </Button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-8"
              >
                <h2 className="font-display text-2xl font-bold">Payment Details</h2>
                <Card className="p-8 space-y-6">
                  <div className="flex items-center justify-between p-4 rounded-xl border-2 border-blue-600 bg-blue-50/50 dark:bg-blue-900/10">
                    <div className="flex items-center space-x-4">
                      <CreditCard className="text-blue-600 w-6 h-6" />
                      <span className="font-bold">Credit / Debit Card</span>
                    </div>
                    <div className="flex -space-x-2">
                      <div className="w-8 h-5 bg-zinc-200 rounded" />
                      <div className="w-8 h-5 bg-zinc-300 rounded" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Card Number</label>
                      <input type="text" className="w-full p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900" placeholder="**** **** **** 1234" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Expiry Date</label>
                        <input type="text" className="w-full p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900" placeholder="MM/YY" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">CVV</label>
                        <input type="text" className="w-full p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900" placeholder="***" />
                      </div>
                    </div>
                  </div>
                </Card>
                <div className="flex items-center space-x-3 text-sm text-zinc-500">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  <span>Your payment information is encrypted and secure.</span>
                </div>
                <div className="flex space-x-4">
                  <Button variant="outline" size="lg" className="flex-grow rounded-2xl" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <Button size="lg" className="flex-[2] rounded-2xl" onClick={handleComplete}>
                    Pay ${total.toFixed(2)}
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-8 py-12"
              >
                <div className="w-24 h-24 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500" />
                </div>
                <div className="space-y-4">
                  <h2 className="font-display text-4xl font-bold tracking-tight">Booking Confirmed!</h2>
                  <p className="text-zinc-600 dark:text-zinc-400 max-w-md mx-auto">
                    Your rental has been successfully processed. We're preparing your device 
                    for delivery. Redirecting to your dashboard...
                  </p>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <h3 className="font-display font-bold text-lg">Order Summary</h3>
            <Card className="p-8 space-y-8">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                  <img src="https://picsum.photos/seed/mac-1/200/200" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-sm leading-tight">{product.name}</p>
                  <p className="text-xs text-zinc-500">1 Month Rental</p>
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-zinc-100 dark:border-zinc-800">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500">Rental Fee</span>
                  <span className="font-medium">${product.price.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500">Refundable Deposit</span>
                  <span className="font-medium">${product.deposit.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500">Tax (GST 18%)</span>
                  <span className="font-medium">${product.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-4 border-t border-zinc-100 dark:border-zinc-800">
                  <span>Total Amount</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 space-y-3">
                <div className="flex items-center space-x-3 text-xs text-zinc-600 dark:text-zinc-400">
                  <Truck className="w-4 h-4 text-blue-600" />
                  <span>Free Express Delivery</span>
                </div>
                <div className="flex items-center space-x-3 text-xs text-zinc-600 dark:text-zinc-400">
                  <Info className="w-4 h-4 text-zinc-400" />
                  <span>Deposit is fully refundable on return.</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
