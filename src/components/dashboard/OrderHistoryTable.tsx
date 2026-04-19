import { motion, AnimatePresence } from "framer-motion";
import { OrderHistory } from "@/types/pos";

interface OrderHistoryTableProps {
  orders: OrderHistory[];
}

export default function OrderHistoryTable({ orders }: OrderHistoryTableProps) {
  const formatCurrency = (price: number) =>
    "Rp " + new Intl.NumberFormat("id-ID").format(Math.round(price));

  const statusConfig = {
    selesai: { label: "Selesai", color: "#2ECC71", bg: "rgba(46,204,113,0.1)" },
    proses: { label: "Proses", color: "#FFB347", bg: "rgba(255,179,71,0.1)" },
    antrian: { label: "Antrian", color: "#8A8A95", bg: "rgba(138,138,149,0.1)" },
  };

  return (
    <div
      className="border-t"
      style={{
        borderColor: "#2E2E36",
        backgroundColor: "#1A1A1F",
      }}
    >
      {/* Header */}
      <div className="px-6 py-3 flex items-center justify-between">
        <h3
          className="text-sm font-bold"
          style={{
            fontFamily: "Syne, sans-serif",
            color: "#F0EDE8",
          }}
        >
          Riwayat Order Hari Ini
        </h3>
        <span
          className="text-xs"
          style={{
            fontFamily: "Space Grotesk, sans-serif",
            color: "#8A8A95",
          }}
        >
          {orders.length} transaksi
        </span>
      </div>

      {/* Table */}
      {orders.length === 0 ? (
        <div className="px-6 py-4 text-center">
          <p
            className="text-xs"
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              color: "#8A8A95",
            }}
          >
            Belum ada transaksi hari ini
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid #2E2E36" }}>
                {["No. Order", "Produk", "Total", "Pembayaran", "Waktu", "Status"].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-2 text-left text-xs font-medium"
                    style={{
                      fontFamily: "Space Grotesk, sans-serif",
                      color: "#8A8A95",
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {orders.map((order, i) => {
                  const status = statusConfig[order.status];
                  return (
                    <motion.tr
                      key={order.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: i * 0.05 }}
                      style={{ borderBottom: "1px solid #2E2E36" }}
                      className="transition-colors duration-150"
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.backgroundColor =
                          "rgba(255,255,255,0.02)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.backgroundColor = "transparent")
                      }
                    >
                      <td className="px-4 py-2.5">
                        <span
                          className="text-xs font-bold"
                          style={{
                            fontFamily: "JetBrains Mono, monospace",
                            color: "#FF6B1A",
                          }}
                        >
                          {order.orderNo}
                        </span>
                      </td>
                      <td className="px-4 py-2.5">
                        <span
                          className="text-xs"
                          style={{
                            fontFamily: "Space Grotesk, sans-serif",
                            color: "#F0EDE8",
                          }}
                        >
                          {order.items}
                        </span>
                      </td>
                      <td className="px-4 py-2.5">
                        <span
                          className="text-xs font-semibold"
                          style={{
                            fontFamily: "JetBrains Mono, monospace",
                            color: "#F0EDE8",
                          }}
                        >
                          {formatCurrency(order.total)}
                        </span>
                      </td>
                      <td className="px-4 py-2.5">
                        <span
                          className="text-xs"
                          style={{
                            fontFamily: "Space Grotesk, sans-serif",
                            color: "#8A8A95",
                          }}
                        >
                          {order.paymentMethod}
                        </span>
                      </td>
                      <td className="px-4 py-2.5">
                        <span
                          className="text-xs"
                          style={{
                            fontFamily: "JetBrains Mono, monospace",
                            color: "#8A8A95",
                          }}
                        >
                          {order.time}
                        </span>
                      </td>
                      <td className="px-4 py-2.5">
                        <span
                          className="text-xs font-medium rounded-full px-2 py-0.5"
                          style={{
                            fontFamily: "Space Grotesk, sans-serif",
                            color: status.color,
                            backgroundColor: status.bg,
                          }}
                        >
                          {status.label}
                        </span>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
