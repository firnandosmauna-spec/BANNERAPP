import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { PRODUCTS, Product } from "@/types/pos";

interface ProductCatalogProps {
  onAddProduct: (product: Product) => void;
}

export default function ProductCatalog({ onAddProduct }: ProductCatalogProps) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");

  const categories = ["Semua", ...new Set(PRODUCTS.map((p) => p.category))];

  const filtered = PRODUCTS.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());
    const matchCat =
      activeCategory === "Semua" || p.category === activeCategory;
    return matchSearch && matchCat;
  });

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);

  return (
    <div
      className="flex flex-col h-full"
      style={{ backgroundColor: "#1A1A1F" }}
    >
      {/* Header */}
      <div className="px-5 pt-5 pb-4">
        <h2
          className="text-lg font-bold mb-4"
          style={{
            fontFamily: "Syne, sans-serif",
            color: "#F0EDE8",
            letterSpacing: "-0.01em",
          }}
        >
          Katalog Produk
        </h2>

        {/* Search */}
        <div className="relative mb-4">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2"
            style={{ color: "#8A8A95" }}
          />
          <input
            type="text"
            placeholder="Cari produk..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl pl-9 pr-4 py-2.5 text-sm outline-none transition-all duration-200"
            style={{
              backgroundColor: "#242429",
              border: "1px solid #2E2E36",
              color: "#F0EDE8",
              fontFamily: "Space Grotesk, sans-serif",
            }}
            onFocus={(e) => {
              e.target.style.borderColor = "#FF6B1A";
              e.target.style.boxShadow = "0 0 0 3px rgba(255,107,26,0.1)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "#2E2E36";
              e.target.style.boxShadow = "none";
            }}
          />
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="flex-shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-150"
              style={{
                fontFamily: "Space Grotesk, sans-serif",
                backgroundColor:
                  activeCategory === cat
                    ? "#FF6B1A"
                    : "rgba(255,255,255,0.05)",
                color: activeCategory === cat ? "#1A1A1F" : "#8A8A95",
                border:
                  activeCategory === cat
                    ? "1px solid #FF6B1A"
                    : "1px solid #2E2E36",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="flex-1 overflow-y-auto px-5 pb-5">
        <div className="grid grid-cols-3 gap-3">
          {filtered.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              index={i}
              onAdd={onAddProduct}
              formatPrice={formatPrice}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16">
            <span className="text-4xl mb-3">🔍</span>
            <p
              className="text-sm"
              style={{
                fontFamily: "Space Grotesk, sans-serif",
                color: "#8A8A95",
              }}
            >
              Produk tidak ditemukan
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function ProductCard({
  product,
  index,
  onAdd,
  formatPrice,
}: {
  product: Product;
  index: number;
  onAdd: (p: Product) => void;
  formatPrice: (n: number) => string;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    setIsClicked(true);
    onAdd(product);
    setTimeout(() => setIsClicked(false), 300);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.04, ease: "easeOut" }}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="rounded-xl p-3.5 cursor-pointer transition-all duration-200 relative overflow-hidden"
      style={{
        backgroundColor: "#242429",
        border: `1px solid ${isHovered ? product.color + "60" : "#2E2E36"}`,
        transform: isHovered ? "translateY(-3px)" : "translateY(0)",
        boxShadow: isHovered
          ? `0 8px 24px ${product.color}25`
          : "0 2px 8px rgba(0,0,0,0.2)",
      }}
    >
      {/* Click ripple */}
      {isClicked && (
        <motion.div
          initial={{ scale: 0, opacity: 0.3 }}
          animate={{ scale: 3, opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 rounded-full"
          style={{
            backgroundColor: product.color,
            transformOrigin: "center",
          }}
        />
      )}

      {/* Icon */}
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center text-xl mb-3"
        style={{
          backgroundColor: product.color + "18",
          border: `1px solid ${product.color}30`,
          transition: "all 0.2s ease",
          transform: isHovered ? "scale(1.05)" : "scale(1)",
        }}
      >
        {product.icon}
      </div>

      {/* Info */}
      <h3
        className="text-xs font-semibold leading-tight mb-1"
        style={{
          fontFamily: "Space Grotesk, sans-serif",
          color: "#F0EDE8",
        }}
      >
        {product.name}
      </h3>
      <p
        className="text-xs mb-2 leading-tight"
        style={{
          fontFamily: "Space Grotesk, sans-serif",
          color: "#8A8A95",
        }}
      >
        {product.description}
      </p>

      {/* Price */}
      <div
        className="text-xs font-bold"
        style={{
          fontFamily: "JetBrains Mono, monospace",
          color: product.color,
        }}
      >
        {formatPrice(product.pricePerM2)}
        <span
          className="font-normal ml-0.5"
          style={{ fontFamily: "Space Grotesk, sans-serif", color: "#8A8A95" }}
        >
          /{product.unit}
        </span>
      </div>
    </motion.div>
  );
}
