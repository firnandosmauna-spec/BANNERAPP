import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Printer, Clock, LogOut, ChevronDown, User } from "lucide-react";

interface TopNavProps {
  kasirName: string;
  onLogout: () => void;
}

export default function TopNav({ kasirName, onLogout }: TopNavProps) {
  const [time, setTime] = useState(new Date());
  const [showDropdown, setShowDropdown] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (d: Date) =>
    d.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

  const formatDate = (d: Date) =>
    d.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  return (
    <>
      <header
        className="flex items-center justify-between px-6 py-3 border-b"
        style={{
          backgroundColor: "#242429",
          borderColor: "#2E2E36",
          height: 60,
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: "#FF6B1A" }}
          >
            <Printer size={16} color="#1A1A1F" />
          </div>
          <span
            className="text-lg font-bold"
            style={{
              fontFamily: "Syne, sans-serif",
              color: "#F0EDE8",
              letterSpacing: "-0.02em",
            }}
          >
            BANNER<span style={{ color: "#FF6B1A" }}>POS</span>
          </span>
        </div>

        {/* Clock */}
        <div className="flex items-center gap-3">
          <Clock size={14} style={{ color: "#8A8A95" }} />
          <div className="text-right">
            <p
              className="text-sm font-bold leading-tight"
              style={{
                fontFamily: "JetBrains Mono, monospace",
                color: "#F0EDE8",
              }}
            >
              {formatTime(time)}
            </p>
            <p
              className="text-xs leading-tight"
              style={{
                fontFamily: "Space Grotesk, sans-serif",
                color: "#8A8A95",
              }}
            >
              {formatDate(time)}
            </p>
          </div>
        </div>

        {/* Kasir + Logout */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 transition-all duration-150"
            style={{
              border: "1px solid #2E2E36",
              backgroundColor: showDropdown ? "#1A1A1F" : "transparent",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#1A1A1F")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = showDropdown
                ? "#1A1A1F"
                : "transparent")
            }
          >
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: "rgba(255,107,26,0.15)" }}
            >
              <User size={14} style={{ color: "#FF6B1A" }} />
            </div>
            <div className="text-left">
              <p
                className="text-xs font-semibold leading-tight"
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  color: "#F0EDE8",
                }}
              >
                {kasirName}
              </p>
              <p
                className="text-xs leading-tight"
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  color: "#8A8A95",
                }}
              >
                Kasir Aktif
              </p>
            </div>
            <ChevronDown
              size={14}
              style={{
                color: "#8A8A95",
                transform: showDropdown ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.2s ease",
              }}
            />
          </button>

          <AnimatePresence>
            {showDropdown && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className="absolute right-0 top-full mt-2 rounded-xl overflow-hidden z-50"
                style={{
                  width: 180,
                  backgroundColor: "#242429",
                  border: "1px solid #2E2E36",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
                }}
              >
                <button
                  onClick={() => {
                    setShowDropdown(false);
                    setShowLogoutConfirm(true);
                  }}
                  className="w-full flex items-center gap-2.5 px-4 py-3 text-sm transition-colors duration-150"
                  style={{
                    fontFamily: "Space Grotesk, sans-serif",
                    color: "#E74C3C",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor =
                      "rgba(231,76,60,0.08)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "transparent")
                  }
                >
                  <LogOut size={14} />
                  Logout
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ backgroundColor: "rgba(0,0,0,0.7)" }}
            onClick={() => setShowLogoutConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="rounded-2xl p-6 w-80"
              style={{
                backgroundColor: "#242429",
                border: "1px solid #2E2E36",
                boxShadow: "0 24px 64px rgba(0,0,0,0.7)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: "rgba(231,76,60,0.1)" }}
              >
                <LogOut size={20} style={{ color: "#E74C3C" }} />
              </div>
              <h3
                className="text-center text-lg font-bold mb-2"
                style={{
                  fontFamily: "Syne, sans-serif",
                  color: "#F0EDE8",
                }}
              >
                Konfirmasi Logout
              </h3>
              <p
                className="text-center text-sm mb-6"
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  color: "#8A8A95",
                }}
              >
                Yakin ingin keluar dari sistem POS?
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowLogoutConfirm(false)}
                  className="flex-1 rounded-xl py-2.5 text-sm font-medium transition-all duration-150"
                  style={{
                    fontFamily: "Space Grotesk, sans-serif",
                    color: "#F0EDE8",
                    border: "1px solid #2E2E36",
                    backgroundColor: "transparent",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#1A1A1F")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "transparent")
                  }
                >
                  Batal
                </button>
                <button
                  onClick={() => {
                    setShowLogoutConfirm(false);
                    onLogout();
                  }}
                  className="flex-1 rounded-xl py-2.5 text-sm font-medium transition-all duration-150"
                  style={{
                    fontFamily: "Space Grotesk, sans-serif",
                    backgroundColor: "#E74C3C",
                    color: "#fff",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.opacity = "0.85")
                  }
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  Ya, Logout
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
