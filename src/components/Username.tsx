import { useState } from "react";

type Props = {
  onJoin: (username: string) => void;
};

export default function Username({ onJoin }: Props) {
  const [name, setName] = useState("");

  const handleJoin = () => {
  alert("Clicked");
  if (name.trim() === "") return;
  onJoin(name.trim());
};

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "30px",
          borderRadius: "8px",
          width: "300px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >
        <h2 style={{ marginBottom: "15px" }}>Enter your name</h2>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "4px",
            border: "1px solid #ccc",
            outline: "none",
          }}
        />

        <button
          onClick={handleJoin}
          style={{
            width: "100%",
            padding: "10px",
            border: "none",
            borderRadius: "4px",
            background: "#4CAF50",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Join Chat
        </button>
      </div>
    </div>
  );
}