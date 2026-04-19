import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LoginPage from "@/components/login/LoginPage";
import Dashboard from "@/components/dashboard/Dashboard";

export default function Home() {
  const [kasirName, setKasirName] = useState<string | null>(null);

  const handleLogin = (name: string) => {
    setKasirName(name);
  };

  const handleLogout = () => {
    setKasirName(null);
  };

  return (
    <div style={{ backgroundColor: "#1A1A1F", minHeight: "100vh" }}>
      <AnimatePresence mode="wait">
        {!kasirName ? (
          <motion.div
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <LoginPage onLogin={handleLogin} />
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, scale: 1.01 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            style={{ height: "100vh" }}
          >
            <Dashboard kasirName={kasirName} onLogout={handleLogout} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
