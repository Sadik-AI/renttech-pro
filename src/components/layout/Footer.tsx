import { Link } from "react-router-dom";
import { Laptop, Github, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: [
      { name: "Laptops", path: "/rentals?category=laptops" },
      { name: "Gaming PCs", path: "/rentals?category=gaming" },
      { name: "MacBooks", path: "/rentals?category=macbooks" },
      { name: "Monitors", path: "/rentals?category=monitors" },
    ],
    Company: [
      { name: "About Us", path: "/about" },
      { name: "Corporate", path: "/corporate" },
      { name: "Careers", path: "/careers" },
      { name: "Contact", path: "/support" },
    ],
    Support: [
      { name: "Help Center", path: "/help" },
      { name: "Terms of Service", path: "/terms" },
      { name: "Privacy Policy", path: "/privacy" },
      { name: "Refund Policy", path: "/refund" },
    ],
  };

  return (
    <footer className="bg-zinc-50 dark:bg-zinc-900/50 border-t border-zinc-100 dark:border-zinc-800 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-black dark:bg-white rounded-xl flex items-center justify-center">
                <Laptop className="text-white dark:text-black w-6 h-6" />
              </div>
              <span className="font-display text-xl font-bold tracking-tight">
                RentTech<span className="text-blue-600">Pro</span>
              </span>
            </Link>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-xs leading-relaxed">
              High-performance tech rentals by Rohan Khandagale. 
              Based in Chikali, Pune (near Dehu). Experience the latest hardware without the upfront cost.
            </p>
            <div className="flex space-x-4">
              {[Twitter, Linkedin, Instagram, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="space-y-6">
              <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-zinc-900 dark:text-white">
                {title}
              </h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-zinc-600 dark:text-zinc-400 hover:text-blue-600 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-10 border-t border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-zinc-500 dark:text-zinc-500">
            © {currentYear} RentTech Pro. Owned by Rohan Khandagale. All rights reserved.
          </p>
          <div className="flex space-x-8 text-sm text-zinc-500 dark:text-zinc-500">
            <Link to="/privacy" className="hover:text-zinc-900 dark:hover:text-white">Privacy</Link>
            <Link to="/terms" className="hover:text-zinc-900 dark:hover:text-white">Terms</Link>
            <Link to="/cookies" className="hover:text-zinc-900 dark:hover:text-white">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
