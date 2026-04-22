import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppFloat } from "./WhatsAppFloat";
import { Splash } from "./Splash";

const SPLASH_KEY = "keyfialem_splash_shown";

export const Layout = () => {
  const [showSplash, setShowSplash] = useState(false);

  useEffect(() => {
    // Show splash once per session
    if (typeof window === "undefined") return;
    const seen = sessionStorage.getItem(SPLASH_KEY);
    if (!seen) {
      setShowSplash(true);
      sessionStorage.setItem(SPLASH_KEY, "1");
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AnimatePresence>
        {showSplash && <Splash key="splash" onDone={() => setShowSplash(false)} />}
      </AnimatePresence>

      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};
