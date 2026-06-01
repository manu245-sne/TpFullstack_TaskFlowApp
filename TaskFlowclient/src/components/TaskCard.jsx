import React from "react";
import { Link } from "react-router-dom";

const TaskCard = ({ tache, onDelete }) => {
  const extrait = tache.description.length > 100 ? tache.description.slice(0, 100) + "..." : tache.description;

  const handleDelete = async (e) => {
    e.preventDefault();
    if (!window.confirm("Confirmer la suppression ?")) return;

    try {
      const response = await fetch(`http://localhost:5000/api/tasks/${tache._id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Erreur lors de la suppression");
      }

      if (onDelete) onDelete();
    } catch (err) {
      alert("Erreur : " + err.message);
    }
  };

  return (
    <div style={{ display: "flex", gap: "1rem", alignItems: "stretch" }}>
      <Link to={`/task/${tache._id}`} style={{ flex: 1, textDecoration: "none", color: "inherit" }}>
        <div
          style={{
            border: "1px solid #e0e0e0",
            borderRadius: "8px",
            padding: "1rem",
            background: "#fafbfc",
            boxShadow: "0 1px 3px rgba(0,0,0,0.03)"
          }}
        >
          <h3 style={{ margin: "0 0 0.5rem 0" }}>{tache.title}</h3>
          <span style={{ fontSize: "0.9em", color: "#888" }}>{tache.status}</span>
          <p style={{ margin: "0.5rem 0 0 0", color: "#444" }}>{extrait}</p>
        </div>
      </Link>
      <button
        onClick={handleDelete}
        style={{
          padding: "0.5rem 1rem",
          borderRadius: "4px",
          background: "#dc3545",
          color: "#fff",
          border: "none",
          fontWeight: "bold",
          cursor: "pointer"
        }}
      >
        ✕
      </button>
    </div>
  );
};

export default TaskCard;
