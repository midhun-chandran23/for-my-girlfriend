export default function LovePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        background:
          "linear-gradient(135deg, #fff0f5, #ffe4ec, #ffd6e7)",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "800px",
          textAlign: "center" as const,
          padding: "50px",
          borderRadius: "35px",
          background: "rgba(255,255,255,0.75)",
          backdropFilter: "blur(15px)",
          boxShadow: "0 20px 50px rgba(255,105,180,.15)",
        }}
      >
        <div style={{ fontSize: "5rem", marginBottom: "10px" }}>
          🥰💖🌹💞
        </div>

        <h1
          style={{
            fontFamily: "var(--font-playfair)",
            color: "#c2185b",
            fontSize: "4rem",
            marginBottom: "15px",
          }}
        >
          I LOVE YOU ❤️
        </h1>

        <h2
          style={{
            color: "#ff4d8d",
            marginBottom: "30px",
            fontSize: "2rem",
          }}
        >
          Sorry... Umma 😘😘😘
        </h2>

       

        <div
          style={{
            fontSize: "2rem",
            marginTop: "35px",
          }}
        >
          💖 💞 💗 💘 💝 💕 ❤️
        </div>

        <div
          style={{
            marginTop: "40px",
            background: "#fff4f8",
            padding: "25px",
            borderRadius: "20px",
          }}
        >
          <p
            style={{
              color: "#c2185b",
              fontSize: "1.2rem",
              fontWeight: "bold",
            }}
          >
            Official Relationship Status
          </p>

          <h1
            style={{
              color: "#ff4d8d",
              marginTop: "10px",
            }}
          >
           💕 💕  Still My Pookie 💕 💕
          </h1>
        </div>
      </div>
    </main>
  );
}