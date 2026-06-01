"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const [acceptSize, setAcceptSize] = useState(1);
  const [count, setCount] = useState(0);

  const [position, setPosition] = useState({
    top: "65%",
    left: "60%",
  });

  const messages = [
    "Reject 😒",
    "Are you sure? 😢",
    "Really sure? 😭",
    "Think again 🥺",
    "Don't break my heart 💔",
    "Please accept 😭❤️",
    "Pookie don't do this 😭💕",
    "I brought flowers 🌹🥺",
    "Okay now you're being mean 😭",
    "Just click Accept ❤️",
  ];

  const moveButton = () => {
    const top = Math.random() * 85;
    const left = Math.random() * 85;

    setPosition({
      top: `${top}%`,
      left: `${left}%`,
    });

    setAcceptSize((prev) => prev + 0.15);
    setCount((prev) => prev + 1);
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        width: "100%",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg,#fff5f7 0%,#ffe4ec 50%,#ffd6e8 100%)",
      }}
    >
      {/* Floating Hearts */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.15,
          fontSize: "2rem",
          pointerEvents: "none",
          textAlign: "center",
          lineHeight: "3rem",
        }}
      >
        ❤️ 💖 💕 💗 💓 💞 💘 ❤️ 💖 💕 ❤️ 💖 💕 💗 💓 💞 💘 ❤️ 💖 💕 ❤️ 💖 💕
      </div>

      {/* Card */}
      <div
        style={{
          width: "90%",
          maxWidth: "700px",
          padding: "45px",
          textAlign: "center",
          borderRadius: "35px",
          background: "rgba(255,255,255,.7)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 20px 50px rgba(255,105,180,.15)",
          zIndex: 2,
        }}
      >
        <div style={{ fontSize: "4rem" }}>🥺💌💕</div>

        <h1
          style={{
            fontFamily: "var(--font-playfair)",
            color: "#c2185b",
            fontSize: "3.5rem",
            marginTop: "15px",
          }}
        >
          My Pookie, I'm Sorry ❤️
        </h1>

        <p
          style={{
            fontFamily: "var(--font-poppins)",
            color: "#7b3f61",
            fontSize: "1.25rem",
            lineHeight: "1.8",
            marginTop: "20px",
            marginBottom: "35px",
          }}
        >
         💕 💕I'm Sorry Fouzi 💕 💕 
          <br />
          Please forgive me 🥺💕
        </p>

        <button
          onClick={() => router.push("/love")}
          style={{
            transform: `scale(${acceptSize})`,
            transition: "all .3s ease",
            padding: "16px 35px",
            fontSize: "20px",
            fontWeight: "bold",
            border: "none",
            borderRadius: "999px",
            cursor: "pointer",
            color: "#fff",
            background:
              "linear-gradient(135deg,#ff4d8d,#ff80ab)",
            boxShadow:
              "0 10px 30px rgba(255,105,180,.4)",
          }}
        >
          Accept Sorry ❤️
        </button>
      </div>

      {/* Running Reject Button */}
      <button
        onMouseEnter={moveButton}
        onClick={moveButton}
        style={{
          position: "absolute",
          top: position.top,
          left: position.left,
          transition: "all .2s ease",
          padding: "14px 26px",
          fontSize: "18px",
          borderRadius: "999px",
          cursor: "pointer",
          border: "2px solid #ffc1d6",
          background: "#fff",
          color: "#c2185b",
          boxShadow: "0 8px 20px rgba(0,0,0,.08)",
          zIndex: 10,
        }}
      >
        {messages[Math.min(count, messages.length - 1)]}
      </button>
    </main>
  );
}