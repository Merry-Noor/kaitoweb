"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";
import { useParams, useRouter } from "next/navigation";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        console.error(error.message);
      } else {
        setProduct(data);
      }

      setLoading(false);
    };

    if (id) fetchProduct();
  }, [id]);

  if (loading) return <div style={{ padding: "80px" }}>Loading...</div>;
  if (!product) return <div style={{ padding: "80px" }}>Product not found</div>;

  return (
    <div
      style={{
        padding: "80px",
        maxWidth: "1100px",
        margin: "auto",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "60px",
      }}
    >
      {/* IMAGE */}
      <div>
        <img
          src={product.file_url}
          alt={product.title}
          style={{
            width: "100%",
            borderRadius: "12px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
          }}
        />
      </div>

      {/* DETAILS */}
      <div>
        <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>
          {product.title}
        </h1>

        <p style={{ color: "#64748b", marginBottom: "20px" }}>
          {product.description}
        </p>

        <h2 style={{ fontSize: "26px", marginBottom: "30px", color: "#2563eb" }}>
          £{product.price}
        </h2>

        <button
          style={{
            padding: "14px 28px",
            background: "#2563eb",
            border: "none",
            borderRadius: "8px",
            color: "#fff",
            cursor: "pointer",
            marginRight: "15px",
          }}
        >
          Buy Now
        </button>

        <button
          onClick={() => router.back()}
          style={{
            padding: "14px 28px",
            background: "#f1f5f9",
            border: "1px solid #e2e8f0",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Back
        </button>
      </div>
    </div>
  );
}