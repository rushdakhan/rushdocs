import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../firebase";

function Home() {
  const navigate = useNavigate();
  const [docs, setDocs] = useState([]);

  // 📄 Fetch docs
  useEffect(() => {
    const docsRef = ref(db, "docs");

    onValue(docsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const docsArray = Object.keys(data).map((id) => ({
          id,
          ...data[id]
        }));
        setDocs(docsArray);
      }
    });
  }, []);

  // ➕ Create new doc
  const createDoc = () => {
    const id = Math.random().toString(36).substring(2, 9);
    navigate(`/doc/${id}`);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a, #1e293b)",
        color: "#e5e7eb",
        padding: "30px"
      }}
    >
      {/* 🔝 Top */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h1 style={{ color: "#93c5fd" }}>RushDocs ✨</h1>

        <button
          onClick={createDoc}
          style={{
            padding: "10px 18px",
            borderRadius: "10px",
            border: "none",
            background: "#3b82f6",
            color: "#fff",
            cursor: "pointer"
          }}
        >
          + New Doc
        </button>
      </div>

      {/* 📄 Docs grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "30px"
        }}
      >
        {docs.map((doc) => (
          <div
            key={doc.id}
            onClick={() => navigate(`/doc/${doc.id}`)}
            style={{
              padding: "20px",
              borderRadius: "15px",
              background: "rgba(255,255,255,0.05)",
              backdropFilter: "blur(10px)",
              cursor: "pointer",
              boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
              transition: "0.2s"
            }}
          >
            <h3>
              {doc.content
                ? doc.content.substring(0, 40) + "..."
                : "Untitled Document"}
            </h3>

            <p style={{ color: "#94a3b8", fontSize: "12px" }}>
              {doc.updatedAt
                ? new Date(doc.updatedAt).toLocaleString()
                : "Just created"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;