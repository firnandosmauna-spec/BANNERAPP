import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TopNav from "./TopNav";
import ProductCatalog from "./ProductCatalog";
import CartPanel from "./CartPanel";
import OrderHistoryTable from "./OrderHistoryTable";
import { CartItem, OrderHistory, Product, MATERIALS, FINISHINGS } from "@/types/pos";

interface DashboardProps {
  kasirName: string;
  onLogout: () => void;
}

let orderCounter = 1;

export default function Dashboard({ kasirName, onLogout }: DashboardProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orderHistory, setOrderHistory] = useState<OrderHistory[]>([]);
  const [successMessage, setSuccessMessage] = useState("");

  const handleAddProduct = (product: Product) => {
    const existingIndex = cartItems.findIndex(
      (item) =>
        item.productId === product.id &&
        item.width === 100 &&
        item.height === 100
    );

    if (existingIndex !== -1) {
      const updated = [...cartItems];
      const item = updated[existingIndex];
      const newQty = item.quantity + 1;
      const area = (item.width / 100) * (item.height / 100);
      updated[existingIndex] = {
        ...item,
        quantity: newQty,
        totalPrice: area * item.pricePerM2 * newQty,
      };
      setCartItems(updated);
    } else {
      const defaultW = 100;
      const defaultH = 100;
      const area = (defaultW / 100) * (defaultH / 100);
      const newItem: CartItem = {
        id: `${product.id}-${Date.now()}`,
        productId: product.id,
        productName: product.name,
        width: defaultW,
        height: defaultH,
        quantity: 1,
        material: MATERIALS[0],
        finishing: FINISHINGS[0],
        designNote: "",
        pricePerM2: product.pricePerM2,
        unit: product.unit,
        totalPrice: area * product.pricePerM2,
      };
      setCartItems((prev) => [...prev, newItem]);
    }
  };

  const handleUpdateItem = (id: string, updates: Partial<CartItem>) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCheckout = (paymentMethod: string, paidAmount: number) => {
    const total = cartItems.reduce((sum, i) => sum + i.totalPrice, 0);
    const itemsLabel = cartItems
      .map((i) => `${i.productName} (${i.width}×${i.height})`)
      .join(", ");

    const now = new Date();
    const orderNo = `ORD-${String(orderCounter++).padStart(4, "0")}`;

    const newOrder: OrderHistory = {
      id: `${Date.now()}`,
      orderNo,
      items: itemsLabel.length > 40 ? itemsLabel.slice(0, 40) + "..." : itemsLabel,
      total,
      paymentMethod,
      status: "selesai",
      time: now.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setOrderHistory((prev) => [newOrder, ...prev]);
    setCartItems([]);
    setSuccessMessage(`Transaksi ${orderNo} berhasil! Total: Rp ${new Intl.NumberFormat("id-ID").format(total)}`);
    setTimeout(() => setSuccessMessage(""), 4000);
  };

  return (
    <div
      className="flex flex-col h-screen overflow-hidden"
      style={{ backgroundColor: "#1A1A1F" }}
    >
      <TopNav kasirName={kasirName} onLogout={onLogout} />

      {/* Success Toast */}
      <AnimatePresence>
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute top-16 left-1/2 -translate-x-1/2 z-50 rounded-xl px-5 py-3 flex items-center gap-2.5"
            style={{
              backgroundColor: "rgba(46,204,113,0.15)",
              border: "1px solid rgba(46,204,113,0.3)",
              backdropFilter: "blur(8px)",
            }}
          >
            <span style={{ fontSize: 16 }}>✅</span>
            <p
              className="text-sm font-medium"
              style={{
                fontFamily: "Space Grotesk, sans-serif",
                color: "#2ECC71",
              }}
            >
              {successMessage}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Product Catalog (60%) */}
        <div
          className="flex flex-col overflow-hidden"
          style={{ width: "60%" }}
        >
          <div className="flex-1 overflow-hidden">
            <ProductCatalog onAddProduct={handleAddProduct} />
          </div>

          {/* Order History */}
          <div
            className="overflow-y-auto"
            style={{ maxHeight: "220px", minHeight: "80px" }}
          >
            <OrderHistoryTable orders={orderHistory} />
          </div>
        </div>

        {/* Right: Cart Panel (40%) */}
        <div className="overflow-hidden" style={{ width: "40%" }}>
          <CartPanel
            items={cartItems}
            onUpdateItem={handleUpdateItem}
            onRemoveItem={handleRemoveItem}
            onCheckout={handleCheckout}
          />
        </div>
      </div>
    </div>
  );
}
