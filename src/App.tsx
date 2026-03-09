import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { Home } from "./pages/Home";
import { ProductListing } from "./pages/ProductListing";
import { ProductDetail } from "./pages/ProductDetail";
import { Dashboard } from "./pages/Dashboard";
import { AdminPanel } from "./pages/AdminPanel";
import { Checkout } from "./pages/Checkout";
import { Corporate } from "./pages/Corporate";
import { Support } from "./pages/Support";
import { About } from "./pages/About";
import { AIRecommendation } from "./components/AIRecommendation";
import { Button } from "./components/ui/Button";
import { Link } from "react-router-dom";
import { FirebaseProvider } from "./contexts/FirebaseContext";

function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-8 px-4">
      <div className="space-y-4">
        <h1 className="font-display text-9xl font-bold text-zinc-100 dark:text-zinc-900">404</h1>
        <h2 className="font-display text-4xl font-bold tracking-tight">Page Not Found</h2>
        <p className="text-zinc-600 dark:text-zinc-400 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved. 
          Let's get you back on track.
        </p>
      </div>
      <Link to="/">
        <Button size="lg" className="rounded-full">
          Back to Home
        </Button>
      </Link>
    </div>
  );
}

function AIAdvisorPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="font-display text-5xl font-bold tracking-tight">AI Tech Advisor</h1>
        <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          Not sure what you need? Chat with our AI assistant to find the perfect 
          hardware for your workflow.
        </p>
      </div>
      <AIRecommendation />
    </div>
  );
}

export default function App() {
  return (
    <FirebaseProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="rentals" element={<ProductListing />} />
            <Route path="rentals/:id" element={<ProductDetail />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="admin" element={<AdminPanel />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="corporate" element={<Corporate />} />
            <Route path="support" element={<Support />} />
            <Route path="about" element={<About />} />
            <Route path="advisor" element={<AIAdvisorPage />} />
            <Route path="404" element={<NotFound />} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Route>
        </Routes>
      </Router>
    </FirebaseProvider>
  );
}
