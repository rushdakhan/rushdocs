import { useParams } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { ref, set, onValue } from "firebase/database";
import { db } from "../firebase";

function Editor() {
  const { id } = useParams();
  const [text, setText] = useState("");
  const [lastSaved, setLastSaved] = useState(null);
  const editorRef = useRef(null);

  // 🔥 Fetch real-time data
  useEffect(() => {
    const docRef = ref(db, "docs/" + id);

    const unsubscribe = onValue(docRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setText(data.content || "");
        setLastSaved(data.updatedAt || null);
      }
    });

    return () => unsubscribe();
  }, [id]);

  // ✍️ Handle typing
  const handleInput = () => {
    const value = editorRef.current.innerText;
    setText(value);
  };

  // share button
  const handleShare = () => {
  const url = window.location.href;
  navigator.clipboard.writeText(url);
  alert("Link copied! Share it 😏");
};
  // 🧠 Sync text ONLY when needed (prevents cursor jump)
  useEffect(() => {
    if (editorRef.current && editorRef.current.innerText !== text) {
      editorRef.current.innerText = text;
    }
  }, [text]);

  // 💾 Auto-save
  useEffect(() => {
    const timeout = setTimeout(() => {
      set(ref(db, "docs/" + id), {
        content: text,
        updatedAt: Date.now()
      });
      setLastSaved(Date.now());
    }, 500);

    return () => clearTimeout(timeout);
  }, [text, id]);

    return (
    <div
        style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a, #1e293b)",
        color: "#e5e7eb"
        }}
    >
      {/* 🔝 Top bar */}
            <div
        style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "15px 30px",
            backdropFilter: "blur(10px)",
            background: "rgba(255,255,255,0.05)",
            borderBottom: "1px solid rgba(255,255,255,0.1)"
        }}
        >
        <h2 style={{ color: "#93c5fd" }}>RushDocs ✨</h2>

        <button
        onClick={handleShare}
        style={{
            padding: "8px 16px",
            borderRadius: "10px",
            border: "none",
            background: "#3b82f6",
            color: "#fff",
            cursor: "pointer"
        }}
        >
        Share 🔗
        </button>
        </div>
      {/* ✍️ Editor */}
     <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning={true}
        onInput={handleInput}
        style={{
            width: "60%",
            margin: "40px auto",
            minHeight: "70vh",
            padding: "30px",
            fontSize: "18px",
            borderRadius: "16px",
            outline: "none",
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(15px)",
            boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
            lineHeight: "1.8",
            color: "#e5e7eb",
            border: "1px solid rgba(59,130,246,0.2)",
            caretColor: "#3b82f6"
        }}
        />

      {/* ⏱️ Last edited */}
            <p style={{ textAlign: "center", color: "#94a3b8" }}>
        {lastSaved
            ? "Last edited: " + new Date(lastSaved).toLocaleTimeString()
            : "Saving..."}
        </p>
    </div>
  );
}

export default Editor;