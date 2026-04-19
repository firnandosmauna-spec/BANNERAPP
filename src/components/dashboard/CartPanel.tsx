import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, ChevronDown, ChevronUp, Plus, Minus } from "lucide-react";
import { CartItem, MATERIALS, FINISHINGS } from "@/types/pos";

interface CartPanelProps {
  items: CartItem[];
  onUpdateItem: (id: string, updates: Partial<CartItem>) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: (paymentMethod: string, paidAmount: number) => void;
}

export default function CartPanel({
  items,
  onUpdateItem,
  onRemoveItem,
  onCheckout,
}: CartPanelProps) {
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<"Tunai" | "Transfer" | "QRIS">("Tunai");
  const [paidAmount, setPaidAmount] = useState("");
  const [paymentError, setPaymentError] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const subtotal = items.reduce((sum, i) => sum + i.totalPrice, 0);
  const discountAmount = (subtotal * discount) / 100;
  const total = subtotal - discountAmount;
  const paid = parseFloat(paidAmount.replace(/\./g, "")) || 0;
  const change = paid - total;

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("id-ID").format(Math.round(price));

  const formatCurrency = (price: number) =>
    "Rp " + new Intl.NumberFormat("id-ID").format(Math.round(price));

  const calcItemTotal = (item: CartItem) => {
    const area = (item.width / 100) * (item.height / 100);
    return area * item.pricePerM2 * item.quantity;
  };

  const updateItemAndRecalc = (id: string, updates: Partial<CartItem>) => {
    const item = items.find((i) => i.id === id);
    if (!item) return;
    const updated = { ...item, ...updates };
    const area = (updated.width / 100) * (updated.height / 100);
    const newTotal = area * updated.pricePerM2 * updated.quantity;
    onUpdateItem(id, { ...updates, totalPrice: newTotal });
  };

  const handleCheckout = () => {
    if (items.length === 0) return;
    if (paymentMethod === "Tunai" && paid < total) {
      setPaymentError("Nominal pembayaran kurang dari total tagihan.");
      return;
    }
    setPaymentError("");
    onCheckout(paymentMethod, paid);
    setPaidAmount("");
    setDiscount(0);
  };

  const paymentMethods = ["Tunai", "Transfer", "QRIS"] as const;

  return (
    <div
      className="flex flex-col h-full"
      style={{
        backgroundColor: "#242429",
        borderLeft: "1px solid #2E2E36",
      }}
    >
      {/* Header */}
      <div
        className="px-5 pt-5 pb-4 border-b"
        style={{ borderColor: "#2E2E36" }}
      >
        <div className="flex items-center justify-between">
          <h2
            className="text-lg font-bold"
            style={{
              fontFamily: "Syne, sans-serif",
              color: "#F0EDE8",
              letterSpacing: "-0.01em",
            }}
          >
            Keranjang Order
          </h2>
          <span
            className="text-xs font-semibold rounded-full px-2.5 py-1"
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              backgroundColor:
                items.length > 0 ? "rgba(255,107,26,0.15)" : "rgba(255,255,255,0.05)",
              color: items.length > 0 ? "#FF6B1A" : "#8A8A95",
            }}
          >
            {items.length} item
          </span>
        </div>
      </div>

      {/* Items List */}
      <div className="flex-1 overflow-y-auto">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full py-12">
            <span className="text-5xl mb-4 opacity-30">🛒</span>
            <p
              className="text-sm"
              style={{
                fontFamily: "Space Grotesk, sans-serif",
                color: "#8A8A95",
              }}
            >
              Pilih produk dari katalog
            </p>
          </div>
        ) : (
          <div className="px-4 py-3 space-y-2">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="rounded-xl overflow-hidden"
                  style={{
                    backgroundColor: "#1A1A1F",
                    border: "1px solid #2E2E36",
                  }}
                >
                  {/* Item Header */}
                  <div className="px-3.5 py-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p
                          className="text-sm font-semibold truncate"
                          style={{
                            fontFamily: "Space Grotesk, sans-serif",
                            color: "#F0EDE8",
                          }}
                        >
                          {item.productName}
                        </p>
                        <p
                          className="text-xs mt-0.5"
                          style={{
                            fontFamily: "JetBrains Mono, monospace",
                            color: "#8A8A95",
                          }}
                        >
                          {item.width} × {item.height} cm · {item.finishing}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() =>
                            setExpandedItem(
                              expandedItem === item.id ? null : item.id
                            )
                          }
                          className="w-6 h-6 rounded-md flex items-center justify-center transition-colors duration-150"
                          style={{
                            color: "#8A8A95",
                            backgroundColor: "rgba(255,255,255,0.04)",
                          }}
                        >
                          {expandedItem === item.id ? (
                            <ChevronUp size={12} />
                          ) : (
                            <ChevronDown size={12} />
                          )}
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(item.id)}
                          className="w-6 h-6 rounded-md flex items-center justify-center transition-colors duration-150"
                          style={{
                            color: "#E74C3C",
                            backgroundColor: "rgba(231,76,60,0.08)",
                          }}
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>

                    {/* Price + Qty */}
                    <div className="flex items-center justify-between mt-2.5">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() =>
                            updateItemAndRecalc(item.id, {
                              quantity: Math.max(1, item.quantity - 1),
                            })
                          }
                          className="w-5 h-5 rounded flex items-center justify-center"
                          style={{
                            backgroundColor: "rgba(255,255,255,0.06)",
                            color: "#8A8A95",
                          }}
                        >
                          <Minus size={10} />
                        </button>
                        <span
                          className="text-sm font-semibold w-5 text-center"
                          style={{
                            fontFamily: "JetBrains Mono, monospace",
                            color: "#F0EDE8",
                          }}
                        >
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateItemAndRecalc(item.id, {
                              quantity: item.quantity + 1,
                            })
                          }
                          className="w-5 h-5 rounded flex items-center justify-center"
                          style={{
                            backgroundColor: "rgba(255,107,26,0.15)",
                            color: "#FF6B1A",
                          }}
                        >
                          <Plus size={10} />
                        </button>
                      </div>
                      <span
                        className="text-sm font-bold"
                        style={{
                          fontFamily: "JetBrains Mono, monospace",
                          color: "#FF6B1A",
                        }}
                      >
                        Rp {formatPrice(item.totalPrice)}
                      </span>
                    </div>
                  </div>

                  {/* Expanded Edit Form */}
                  <AnimatePresence>
                    {expandedItem === item.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                        style={{ borderTop: "1px solid #2E2E36" }}
                      >
                        <div className="p-3.5 space-y-3">
                          {/* Size inputs */}
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label
                                className="block text-xs mb-1"
                                style={{
                                  fontFamily: "Space Grotesk, sans-serif",
                                  color: "#8A8A95",
                                }}
                              >
                                Lebar (cm)
                              </label>
                              <input
                                type="number"
                                value={item.width}
                                onChange={(e) =>
                                  updateItemAndRecalc(item.id, {
                                    width: parseFloat(e.target.value) || 0,
                                  })
                                }
                                className="w-full rounded-lg px-3 py-2 text-xs outline-none"
                                style={{
                                  backgroundColor: "#242429",
                                  border: "1px solid #2E2E36",
                                  color: "#F0EDE8",
                                  fontFamily: "JetBrains Mono, monospace",
                                }}
                              />
                            </div>
                            <div>
                              <label
                                className="block text-xs mb-1"
                                style={{
                                  fontFamily: "Space Grotesk, sans-serif",
                                  color: "#8A8A95",
                                }}
                              >
                                Tinggi (cm)
                              </label>
                              <input
                                type="number"
                                value={item.height}
                                onChange={(e) =>
                                  updateItemAndRecalc(item.id, {
                                    height: parseFloat(e.target.value) || 0,
                                  })
                                }
                                className="w-full rounded-lg px-3 py-2 text-xs outline-none"
                                style={{
                                  backgroundColor: "#242429",
                                  border: "1px solid #2E2E36",
                                  color: "#F0EDE8",
                                  fontFamily: "JetBrains Mono, monospace",
                                }}
                              />
                            </div>
                          </div>

                          {/* Material */}
                          <div>
                            <label
                              className="block text-xs mb-1"
                              style={{
                                fontFamily: "Space Grotesk, sans-serif",
                                color: "#8A8A95",
                              }}
                            >
                              Material
                            </label>
                            <select
                              value={item.material}
                              onChange={(e) =>
                                onUpdateItem(item.id, {
                                  material: e.target.value,
                                })
                              }
                              className="w-full rounded-lg px-3 py-2 text-xs outline-none"
                              style={{
                                backgroundColor: "#242429",
                                border: "1px solid #2E2E36",
                                color: "#F0EDE8",
                                fontFamily: "Space Grotesk, sans-serif",
                              }}
                            >
                              {MATERIALS.map((m) => (
                                <option key={m} value={m}>
                                  {m}
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* Finishing */}
                          <div>
                            <label
                              className="block text-xs mb-1"
                              style={{
                                fontFamily: "Space Grotesk, sans-serif",
                                color: "#8A8A95",
                              }}
                            >
                              Finishing
                            </label>
                            <select
                              value={item.finishing}
                              onChange={(e) =>
                                onUpdateItem(item.id, {
                                  finishing: e.target.value,
                                })
                              }
                              className="w-full rounded-lg px-3 py-2 text-xs outline-none"
                              style={{
                                backgroundColor: "#242429",
                                border: "1px solid #2E2E36",
                                color: "#F0EDE8",
                                fontFamily: "Space Grotesk, sans-serif",
                              }}
                            >
                              {FINISHINGS.map((f) => (
                                <option key={f} value={f}>
                                  {f}
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* Design note */}
                          <div>
                            <label
                              className="block text-xs mb-1"
                              style={{
                                fontFamily: "Space Grotesk, sans-serif",
                                color: "#8A8A95",
                              }}
                            >
                              Catatan Desain
                            </label>
                            <textarea
                              value={item.designNote}
                              onChange={(e) =>
                                onUpdateItem(item.id, {
                                  designNote: e.target.value,
                                })
                              }
                              placeholder="Masukkan catatan desain..."
                              rows={2}
                              className="w-full rounded-lg px-3 py-2 text-xs outline-none resize-none"
                              style={{
                                backgroundColor: "#242429",
                                border: "1px solid #2E2E36",
                                color: "#F0EDE8",
                                fontFamily: "Space Grotesk, sans-serif",
                              }}
                            />
                          </div>

                          {/* Area info */}
                          <div
                            className="rounded-lg px-3 py-2 flex items-center justify-between"
                            style={{ backgroundColor: "rgba(255,107,26,0.06)" }}
                          >
                            <span
                              className="text-xs"
                              style={{
                                fontFamily: "Space Grotesk, sans-serif",
                                color: "#8A8A95",
                              }}
                            >
                              Luas:{" "}
                              <span style={{ color: "#FFB347" }}>
                                {(
                                  ((item.width / 100) * item.height) /
                                  100
                                ).toFixed(2)}{" "}
                                m²
                              </span>
                            </span>
                            <span
                              className="text-xs font-bold"
                              style={{
                                fontFamily: "JetBrains Mono, monospace",
                                color: "#FF6B1A",
                              }}
                            >
                              Rp {formatPrice(item.totalPrice)}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Summary & Payment */}
      {items.length > 0 && (
        <div
          className="border-t px-5 pt-4 pb-5 space-y-4"
          style={{ borderColor: "#2E2E36" }}
        >
          {/* Summary */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span
                className="text-xs"
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  color: "#8A8A95",
                }}
              >
                Subtotal
              </span>
              <span
                className="text-sm font-semibold"
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  color: "#F0EDE8",
                }}
              >
                {formatCurrency(subtotal)}
              </span>
            </div>

            {/* Discount */}
            <div className="flex justify-between items-center">
              <span
                className="text-xs"
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  color: "#8A8A95",
                }}
              >
                Diskon (%)
              </span>
              <input
                type="number"
                value={discount || ""}
                onChange={(e) =>
                  setDiscount(
                    Math.min(100, Math.max(0, parseFloat(e.target.value) || 0))
                  )
                }
                placeholder="0"
                className="w-16 rounded-lg px-2 py-1 text-xs text-right outline-none"
                style={{
                  backgroundColor: "#1A1A1F",
                  border: "1px solid #2E2E36",
                  color: "#FFB347",
                  fontFamily: "JetBrains Mono, monospace",
                }}
              />
            </div>

            {discount > 0 && (
              <div className="flex justify-between items-center">
                <span
                  className="text-xs"
                  style={{
                    fontFamily: "Space Grotesk, sans-serif",
                    color: "#8A8A95",
                  }}
                >
                  Hemat
                </span>
                <span
                  className="text-xs font-semibold"
                  style={{
                    fontFamily: "JetBrains Mono, monospace",
                    color: "#2ECC71",
                  }}
                >
                  -{formatCurrency(discountAmount)}
                </span>
              </div>
            )}

            <div
              className="h-px"
              style={{ backgroundColor: "#2E2E36" }}
            />

            <div className="flex justify-between items-center">
              <span
                className="text-sm font-semibold"
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  color: "#F0EDE8",
                }}
              >
                Total
              </span>
              <span
                className="text-base font-bold"
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  color: "#FF6B1A",
                }}
              >
                {formatCurrency(total)}
              </span>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <p
              className="text-xs mb-2"
              style={{
                fontFamily: "Space Grotesk, sans-serif",
                color: "#8A8A95",
              }}
            >
              Metode Pembayaran
            </p>
            <div className="grid grid-cols-3 gap-2">
              {paymentMethods.map((method) => (
                <button
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className="rounded-lg py-2 text-xs font-medium transition-all duration-150"
                  style={{
                    fontFamily: "Space Grotesk, sans-serif",
                    backgroundColor:
                      paymentMethod === method
                        ? "#FF6B1A"
                        : "rgba(255,255,255,0.04)",
                    color:
                      paymentMethod === method ? "#1A1A1F" : "#8A8A95",
                    border:
                      paymentMethod === method
                        ? "1px solid #FF6B1A"
                        : "1px solid #2E2E36",
                  }}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>

          {/* Paid Amount (Tunai only) */}
          {paymentMethod === "Tunai" && (
            <div>
              <label
                className="block text-xs mb-1.5"
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  color: "#8A8A95",
                }}
              >
                Nominal Dibayar
              </label>
              <input
                type="number"
                value={paidAmount}
                onChange={(e) => {
                  setPaidAmount(e.target.value);
                  setPaymentError("");
                }}
                placeholder="0"
                className="w-full rounded-xl px-4 py-2.5 text-sm outline-none transition-all duration-200"
                style={{
                  backgroundColor: "#1A1A1F",
                  border: `1px solid ${paymentError ? "rgba(231,76,60,0.4)" : "#2E2E36"}`,
                  color: "#F0EDE8",
                  fontFamily: "JetBrains Mono, monospace",
                }}
              />
              {paymentError && (
                <p
                  className="text-xs mt-1"
                  style={{
                    fontFamily: "Space Grotesk, sans-serif",
                    color: "#E74C3C",
                  }}
                >
                  {paymentError}
                </p>
              )}
              {paid >= total && paid > 0 && (
                <div
                  className="flex justify-between items-center mt-2 rounded-lg px-3 py-2"
                  style={{ backgroundColor: "rgba(46,204,113,0.08)" }}
                >
                  <span
                    className="text-xs"
                    style={{
                      fontFamily: "Space Grotesk, sans-serif",
                      color: "#8A8A95",
                    }}
                  >
                    Kembalian
                  </span>
                  <span
                    className="text-sm font-bold"
                    style={{
                      fontFamily: "JetBrains Mono, monospace",
                      color: "#2ECC71",
                    }}
                  >
                    {formatCurrency(change)}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Checkout Button */}
          <motion.button
            onClick={handleCheckout}
            whileTap={{ scale: 0.97 }}
            className="w-full rounded-xl py-3.5 text-sm font-bold flex items-center justify-center gap-2 transition-all duration-200"
            style={{
              fontFamily: "Syne, sans-serif",
              backgroundColor: "#FF6B1A",
              color: "#1A1A1F",
              letterSpacing: "0.01em",
            }}
            whileHover={{ backgroundColor: "#FFB347" }}
          >
            🖨️ Cetak Nota & Proses
          </motion.button>
        </div>
      )}

      {/* Delete Confirmation */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
          >
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              className="rounded-2xl p-5 w-72"
              style={{
                backgroundColor: "#242429",
                border: "1px solid #2E2E36",
              }}
            >
              <p
                className="text-sm font-semibold mb-1"
                style={{
                  fontFamily: "Syne, sans-serif",
                  color: "#F0EDE8",
                }}
              >
                Hapus item ini?
              </p>
              <p
                className="text-xs mb-4"
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  color: "#8A8A95",
                }}
              >
                Item akan dihapus dari keranjang.
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 rounded-xl py-2 text-sm font-medium"
                  style={{
                    fontFamily: "Space Grotesk, sans-serif",
                    color: "#F0EDE8",
                    border: "1px solid #2E2E36",
                    backgroundColor: "transparent",
                  }}
                >
                  Batal
                </button>
                <button
                  onClick={() => {
                    onRemoveItem(deleteConfirm);
                    setDeleteConfirm(null);
                    if (expandedItem === deleteConfirm) setExpandedItem(null);
                  }}
                  className="flex-1 rounded-xl py-2 text-sm font-medium"
                  style={{
                    fontFamily: "Space Grotesk, sans-serif",
                    backgroundColor: "#E74C3C",
                    color: "#fff",
                  }}
                >
                  Hapus
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
