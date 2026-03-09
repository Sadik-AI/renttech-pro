import { cn } from "@/src/lib/utils";
import * as React from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import { Laptop, Menu, X, ShoppingCart, User, Search } from "lucide-react";
import { Button } from "../ui/Button";
import { useFirebase } from "../../contexts/FirebaseContext";

export function Navbar() {
  const { user, signIn, logout } = useFirebase();
  const [isOpen, setIsOpen] = React.useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();

  const navBg = useTransform(
    scrollY,
    [0, 50],
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.8)"]
  );

  const navBorder = useTransform(
    scrollY,
    [0, 50],
    ["rgba(255, 255, 255, 0)", "rgba(0, 0, 0, 0.05)"]
  );

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Rentals", path: "/rentals" },
    { name: "Corporate", path: "/corporate" },
    { name: "About", path: "/about" },
    { name: "Support", path: "/support" },
    { name: "AI Advisor", path: "/advisor" },
  ];

  return (
    <motion.nav
      style={{ backgroundColor: navBg, borderColor: navBorder }}
      className="fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-md transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-black dark:bg-white rounded-xl flex items-center justify-center group-hover:rotate-6 transition-transform">
              <Laptop className="text-white dark:text-black w-6 h-6" />
            </div>
            <span className="font-display text-xl font-bold tracking-tight">
              RentTech<span className="text-blue-600">Pro</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-blue-600",
                  location.pathname === link.path
                    ? "text-blue-600"
                    : "text-zinc-600 dark:text-zinc-400"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <Search className="w-5 h-5" />
            </Button>
            <Link to="/dashboard">
              <Button variant="ghost" size="icon">
                <ShoppingCart className="w-5 h-5" />
              </Button>
            </Link>
            {user ? (
              <div className="flex items-center space-x-4">
                <Link to="/dashboard" className="w-8 h-8 rounded-full overflow-hidden border border-zinc-200">
                  <img src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}`} alt="Profile" />
                </Link>
                <Button variant="outline" size="sm" onClick={logout}>Sign Out</Button>
              </div>
            ) : (
              <Button variant="primary" size="sm" onClick={signIn}>Sign In</Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white dark:bg-zinc-950 border-b border-zinc-100 dark:border-zinc-900 px-4 pt-2 pb-6 space-y-2"
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-4 text-base font-medium text-zinc-600 dark:text-zinc-400 hover:text-blue-600"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 flex flex-col space-y-3">
            {user ? (
              <>
                <Link to="/dashboard" onClick={() => setIsOpen(false)}>
                  <Button variant="outline" className="w-full">Dashboard</Button>
                </Link>
                <Button variant="ghost" className="w-full" onClick={logout}>Sign Out</Button>
              </>
            ) : (
              <Button variant="primary" className="w-full" onClick={signIn}>Sign In</Button>
            )}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
