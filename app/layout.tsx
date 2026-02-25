import "./globals.css";

export const metadata = {
  title: "Kaito Ltd",
  description: "Key to Artificial Intelligence & Technology",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "Inter, Arial, sans-serif",
          color: "#1e293b",
          background: `
            linear-gradient(
              180deg,
              #ffffff 0%,
              #f8fafc 40%,
              #e2e8f0 100%
            )
          `,
          overflowX: "hidden",
        }}
      >
        {/* Soft Background Glow */}
        <div
          style={{
            position: "fixed",
            top: "-200px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "900px",
            height: "900px",
            background:
              "radial-gradient(circle, rgba(37,99,235,0.15) 0%, transparent 70%)",
            filter: "blur(120px)",
            zIndex: -1,
          }}
        />

        {/* HEADER */}
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px 80px",
            background: "rgba(255,255,255,0.8)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid #e2e8f0",
            position: "sticky",
            top: 0,
            zIndex: 1000,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <img
              src="/logo/kaito.png"
              alt="Kaito Logo"
              style={{ width: "36px", height: "36px" }}
            />
            <div style={{ display: "flex", gap: "4px", alignItems: "flex-end" }}>
              <span
                style={{
                  fontWeight: 600,
                  letterSpacing: "1px",
                  color: "#0f172a",
                }}
              >
                KAITO
              </span>
              <span style={{ fontSize: "11px", color: "#64748b" }}>
                ltd
              </span>
            </div>
          </div>

          <nav style={{ display: "flex", gap: "30px" }}>
            <a href="#" style={navStyle}>Platform</a>
            <a href="#" style={navStyle}>Pricing</a>
            <a href="/login" style={buttonStyle}>Login</a>
          </nav>
        </header>

        <div className="fade-wrapper">{children}</div>

        {/* FOOTER */}
        <footer
          style={{
            textAlign: "center",
            padding: "40px",
            borderTop: "1px solid #e2e8f0",
            marginTop: "100px",
            color: "#64748b",
            backgroundColor: "#ffffff",
          }}
        >
          © {new Date().getFullYear()} Kaito Ltd
        </footer>
      </body>
    </html>
  );
}

const navStyle: React.CSSProperties = {
  color: "#475569",
  textDecoration: "none",
  fontWeight: 500,
  transition: "0.3s",
};

const buttonStyle: React.CSSProperties = {
  padding: "8px 20px",
  backgroundColor: "#2563eb",
  borderRadius: "6px",
  color: "#ffffff",
  textDecoration: "none",
  fontWeight: 500,
};