import { useState } from "react";
import { useStore } from "./store";

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);

    const payload = {
      nodes,
      edges,
    };

    console.log("Pipeline Payload:", payload);

    try {
      const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      console.log("Backend Response:", data);

      setResult(data);
    } catch (err) {
      console.error(err);
      alert("Backend is not running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          margin: "24px 0",
        }}
      >
        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            padding: "14px 36px",
            borderRadius: 12,
            border: "none",
            background: loading
              ? "#94A3B8"
              : "linear-gradient(90deg,#2563EB,#4F46E5)",
            color: "#fff",
            fontWeight: 600,
            fontSize: 16,
            cursor: loading ? "not-allowed" : "pointer",
            boxShadow: "0 12px 25px rgba(37,99,235,.25)",
          }}
        >
          {loading ? "Parsing..." : "Submit Pipeline"}
        </button>
      </div>

      {result && (
        <>
          {/* Overlay */}
          <div
            onClick={() => setResult(null)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,.45)",
              zIndex: 99998,
            }}
          />

          {/* Modal */}
          <div
            style={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 420,
              background: "#fff",
              borderRadius: 18,
              padding: 28,
              boxShadow: "0 30px 80px rgba(0,0,0,.35)",
              zIndex: 99999,
              fontFamily: "sans-serif",
            }}
          >
            <h2
              style={{
                margin: 0,
                textAlign: "center",
                color: "#2563EB",
              }}
            >
              🎉 Pipeline Analysis
            </h2>

            <p
              style={{
                textAlign: "center",
                color: "#64748B",
                marginTop: 8,
                marginBottom: 25,
              }}
            >
              Backend parsed your pipeline successfully.
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "12px 0",
                borderBottom: "1px solid #E5E7EB",
              }}
            >
              <strong>📦 Total Nodes</strong>
              <span>{result.num_nodes}</span>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "12px 0",
                borderBottom: "1px solid #E5E7EB",
              }}
            >
              <strong>🔗 Total Edges</strong>
              <span>{result.num_edges}</span>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "12px 0",
              }}
            >
              <strong>🌳 Is DAG</strong>

              <span
                style={{
                  fontWeight: 700,
                  color: result.is_dag ? "#16A34A" : "#DC2626",
                }}
              >
                {result.is_dag ? "YES ✅" : "NO ❌"}
              </span>
            </div>

            <button
              onClick={() => setResult(null)}
              style={{
                width: "100%",
                marginTop: 24,
                padding: "14px",
                border: "none",
                borderRadius: 12,
                background: "#2563EB",
                color: "#fff",
                cursor: "pointer",
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              Close
            </button>
          </div>
        </>
      )}
    </>
  );
};