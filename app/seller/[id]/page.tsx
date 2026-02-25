"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";
import { useParams, useRouter } from "next/navigation";

export default function SellerProfilePage() {
  const { id } = useParams(); // seller id
  const router = useRouter();

  const [seller, setSeller] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!id) return;

      // 1) fetch seller
      const { data: sellerData, error: sellerError } = await supabase
        .from("sellers")
        .select("*")
        .eq("id", id)
        .single();

      if (sellerError) {
        console.error(sellerError.message);
        setLoading(false);
        return;
      }

      setSeller(sellerData);

      // 2) fetch seller products
      const { data: productData, error: productError } = await supabase
        .from("products")
        .select("*")
        .eq("seller_id", id)
        .order("created_at", { ascending: false });

      if (productError) console.error(productError.message);

      setProducts(productData || []);
      setLoading(false);
    };

    load();
  }, [id]);

  if (loading) return <div style={{ padding: "80px" }}>Loading...</div>;
  if (!seller) return <div style={{ padding: "80px" }}>Seller not found</div>;

  return (
    <main style={{ padding: "80px", maxWidth: "1200px", margin: "auto" }}>
      {/* Seller Header */}
      <div
        style={{
          background: "#0b1b3a",
          border: "1px solid rgba(255,255,255,0.10)",
          borderRadius: "18px",
          padding: "26px",
          marginBottom: "30px",
          color: "#fff",
          boxShadow: "0 18px 45px rgba(0,0,0,0.15)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", gap: "20px" }}>
          <div>
            <h1 style={{ margin: 0, fontSize: "28px" }}>
              {seller.shop_name || "Seller Store"}
            </h1>
            <p style={{ marginTop: "10px", opacity: 0.85 }}>
              {seller.bio || "Premium products. Fast support. Trusted seller."}
            </p>
          </div>

          <button
            onClick={() => router.back()}
            style={{
              height: "44px",
              padding: "0 18px",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.25)",
              color: "#fff",
              borderRadius: "10px",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            Back
          </button>
        </div>
      </div>

      {/* Products */}
      <h2 style={{ marginBottom: "16px" }}>Products</h2>

      {products.length === 0 && <p>No products yet</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "22px",
        }}
      >
        {products.map((p) => (
          <div
            key={p.id}
            onClick={() => router.push(`/product/${p.id}`)}
            style={{
              cursor: "pointer",
              background: "#0f2147",
              borderRadius: "16px",
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.10)",
              boxShadow: "0 14px 35px rgba(0,0,0,0.12)",
              transition: "0.25s",
              color: "#fff",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-6px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0px)")}
          >
            <img
              src={p.file_url}
              alt={p.title}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />

            <div style={{ padding: "18px" }}>
              <h3 style={{ margin: "0 0 8px 0" }}>{p.title}</h3>
              <p style={{ margin: 0, opacity: 0.8 }}>{p.description}</p>

              <p style={{ marginTop: "12px", fontWeight: 700, color: "#7cc4ff" }}>
                £{p.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}