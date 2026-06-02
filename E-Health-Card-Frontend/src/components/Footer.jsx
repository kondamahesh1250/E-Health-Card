
export default function Footer() {
  return (
    <footer
      style={{
        background: "#0A3D62",
        color: "#fff",
        padding: "20px 0",
        textAlign: "center",
        // marginTop: "40px",
      }}
    >
      <div
        style={{ marginBottom: "10px", fontSize: "18px", fontWeight: "bold" }}
      >
        E-Health Card System
      </div>

      <div style={{ fontSize: "14px", opacity: 0.8 }}>
        Secure • Reliable • Real-Time Healthcare Management
      </div>

      <div style={{ marginTop: "15px", fontSize: "14px" }}>
        © {new Date().getFullYear()} E-Health Card. All Rights Reserved.
      </div>
    </footer>
  );
}
