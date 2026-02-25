"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");
  const router = useRouter();

  // Load user + products
  useEffect(() => {
    const loadData = async () => {
      const { data } = await supabase.auth.getUser();

      if (!data.user) {
        router.push("/login");
      } else {
        setUser(data.user);
        fetchProducts(data.user.id);
      }
    };

    loadData();
  }, []);

  const fetchProducts = async (userId: string) => {
    const { data } = await supabase
      .from("products")
      .select("*")
      .eq("seller_id", userId)
      .order("created_at", { ascending: false });

    setProducts(data || []);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  const handleAddProduct = async () => {
    if (!user || !file) {
      setMessage("Please fill all fields and select an image");
      return;
    }

    const filePath = `${user.id}/${Date.now()}-${file.name}`;

    // Upload image
    const { error: uploadError } = await supabase.storage
      .from("products")
      .upload(filePath, file);

    if (uploadError) {
      setMessage(uploadError.message);
      return;
    }

    // Get public URL
    const { data } = supabase.storage
      .from("products")
      .getPublicUrl(filePath);

    const imageUrl = data.publicUrl;

    // Insert product
    const { error } = await supabase.from("products").insert([
      {
        title,
        description,
        price: Number(price),
        seller_id: user.id,
        file_url: imageUrl,
      },
    ]);

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Product added successfully");
      setTitle("");
      setDescription("");
      setPrice("");
      setFile(null);
      fetchProducts(user.id); // reload list properly
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id);

    if (!error && user) {
      fetchProducts(user.id);
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: "900px", margin: "auto" }}>
      <h1>Seller Dashboard</h1>

      {user && (
        <>
          <p>Logged in as: {user.email}</p>

          <button
            onClick={handleLogout}
            style={{
              padding: "8px",
              backgroundColor: "red",
              color: "white",
              border: "none",
              cursor: "pointer",
              marginBottom: "20px",
            }}
          >
            Logout
          </button>

          <h2>Add Product</h2>

          <input
            type="text"
            placeholder="Product Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />

          <textarea
            placeholder="Product Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />

          <div style={{ marginBottom: "10px" }}>
            <span style={{ marginRight: "5px" }}>£</span>
            <input
              type="number"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              style={{ padding: "10px", width: "90%" }}
            />
          </div>

          <input
            type="file"
            onChange={(e) => {
              if (e.target.files) setFile(e.target.files[0]);
            }}
            style={{ marginBottom: "10px" }}
          />

          <button
            onClick={handleAddProduct}
            style={{
              padding: "12px",
              backgroundColor: "#4aa3ff",
              color: "white",
              border: "none",
              cursor: "pointer",
              width: "100%",
            }}
          >
            Add Product
          </button>

          {message && <p style={{ marginTop: "15px" }}>{message}</p>}

          <hr style={{ margin: "40px 0" }} />

          <h2>Your Products</h2>

          {products.length === 0 && <p>No products yet</p>}

          <div style={{ display: "grid", gap: "20px" }}>
            {products.map((product) => (
              <div
                key={product.id}
                style={{
                  border: "1px solid #ccc",
                  padding: "15px",
                  borderRadius: "8px",
                }}
              >
                <img
                  src={product.file_url}
                  alt={product.title}
                  style={{ width: "200px", marginBottom: "10px" }}
                />

                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <p><strong>£{product.price}</strong></p>

                <button
                  onClick={() => handleDelete(product.id)}
                  style={{
                    marginTop: "10px",
                    padding: "6px 10px",
                    backgroundColor: "red",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}