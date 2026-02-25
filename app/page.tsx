"use client";

import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const [products, setProducts] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      setProducts(data || []);
    };

    fetchProducts();
  }, []);

  return (
    <main style={{ padding: "80px", maxWidth: "1200px", margin: "auto" }}>
      {/* HERO SECTION */}
      <section style={{ marginBottom: "80px", maxWidth: "700px" }}>
        <h1
          style={{
            fontSize: "48px",
            fontWeight: 700,
            lineHeight: "1.2",
          }}
        >
          The Future of Digital Commerce
        </h1>

        <p style={{ marginTop: "20px", color: "#64748b", fontSize: "18px" }}>
          Launch your digital store. Sell globally. Scale with confidence.
        </p>

        <button
          onClick={() => router.push("/signup")}
          style={{
            marginTop: "30px",
            padding: "14px 28px",
            background: "#2563eb",
            border: "none",
            borderRadius: "8px",
            color: "#fff",
            cursor: "pointer",
            transition: "0.3s",
          }}
        >
          Start Selling
        </button>
      </section>

      {/* MARKETPLACE GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "30px",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => router.push(`/product/${product.id}`)}
            style={{
              cursor: "pointer",
              background: "linear-gradient(180deg, #1e3a8a 0%, #1e40af 100%)",
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0 15px 40px rgba(30,64,175,0.3)",
              transition: "0.3s",
              color: "white",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-6px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0px)")
            }
          >
            <img
              src={product.file_url}
              alt={product.title}
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
              }}
            />

            <div style={{ padding: "20px" }}>
              <h3>{product.title}</h3>

              <p style={{ color: "rgba(255,255,255,0.85)" }}>
                {product.description}
              </p>

              <p style={{ color: "#93c5fd", fontWeight: 600 }}>
                £{product.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}