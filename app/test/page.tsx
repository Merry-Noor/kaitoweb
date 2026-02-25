"use client";

import { useEffect } from "react";
import { supabase } from "../lib/supabase";

export default function TestPage() {
  useEffect(() => {
    async function testConnection() {
      const { data, error } = await supabase
        .from("products")
        .select("*");

      console.log("DATA:", data);
      console.log("ERROR:", error);
    }

    testConnection();
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1>Supabase Test Page</h1>
      <p>Open console (F12)</p>
    </div>
  );
}