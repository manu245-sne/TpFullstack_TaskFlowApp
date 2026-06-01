import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const API_BASE = "http://localhost:5000/api";

const TaskDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tache, setTache] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [titre, setTitre] = useState("");
  const [description, setDescription] = useState("");
  const [statut, setStatut] = useState("A faire");

  // Charger la tâche au montage
  useEffect(() => {
    const fetchTask = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_BASE}/tasks`);
        if (!response.ok) throw new Error("Erreur lors de la récupération");
        const tasks = await response.json();
        const found = tasks.find(t => t._id === id);
        if (found) {
          setTache(found);
          setTitre(found.title);
          setDescription(found.description);
          setStatut(found.status);
        } else {
          setError("Tâche non trouvée");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [id]);

  const handleEdit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_BASE}/tasks/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: statut })
      });

      if (!response.ok) throw new Error("Erreur lors de la mise à jour");
      const updated = await response.json();
      setTache(updated);
      setEditMode(false);
    } catch (err) {
      alert("Erreur : " + err.message);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Confirmer la suppression ?")) return;
    try {
      const response = await fetch(`${API_BASE}/tasks/${id}`, {
        method: "DELETE"
      });
      if (!response.ok) throw new Error("Erreur lors de la suppression");
      navigate("/");
    } catch (err) {
      alert("Erreur : " + err.message);
    }
  };

  if (loading) return <div style={{ maxWidth: 600, margin: "2rem auto", padding: "1rem" }}>Chargement...</div>;
  if (error) return <div style={{ maxWidth: 600, margin: "2rem auto", padding: "1rem", color: "#c00" }}>{error}</div>;
  if (!tache) return <div style={{ maxWidth: 600, margin: "2rem auto", padding: "1rem", color: "#c00" }}>Tâche introuvable.</div>;

  return (
    <div style={{ maxWidth: 600, margin: "2rem auto", padding: "1rem" }}>
      <h2>Détail de la tâche</h2>
      <div style={{ background: "#f5f5f5", borderRadius: "8px", padding: "1rem" }}>
        <p><strong>ID :</strong> {tache._id}</p>
        {editMode ? (
          <form onSubmit={handleEdit}>
            <div style={{ marginBottom: "1rem" }}>
              <label htmlFor="titre">Titre</label><br />
              <input
                id="titre"
                type="text"
                value={titre}
                disabled
                style={{ width: "100%", padding: "0.5rem", borderRadius: "4px", border: "1px solid #ccc", backgroundColor: "#eee" }}
              />
              <small style={{ color: "#888" }}>Titre non modifiable</small>
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <label htmlFor="description">Description</label><br />
              <textarea
                id="description"
                value={description}
                disabled
                rows={3}
                style={{ width: "100%", padding: "0.5rem", borderRadius: "4px", border: "1px solid #ccc", backgroundColor: "#eee" }}
              />
              <small style={{ color: "#888" }}>Description non modifiable</small>
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <label htmlFor="statut">Statut</label><br />
              <select
                id="statut"
                value={statut}
                onChange={e => setStatut(e.target.value)}
                style={{ width: "100%", padding: "0.5rem", borderRadius: "4px", border: "1px solid #ccc" }}
              >
                <option value="A faire">A faire</option>
                <option value="En cours">En cours</option>
                <option value="Termine">Termine</option>
              </select>
            </div>
            <button type="submit" style={{ padding: "0.5rem 1.5rem", borderRadius: "4px", background: "#1976d2", color: "#fff", border: "none", fontWeight: "bold", marginRight: 8 }}>
              Enregistrer
            </button>
            <button type="button" onClick={() => setEditMode(false)} style={{ padding: "0.5rem 1.5rem", borderRadius: "4px", background: "#eee", color: "#333", border: "none", fontWeight: "bold" }}>
              Annuler
            </button>
          </form>
        ) : (
          <>
            <p><strong>Titre :</strong> {tache.title}</p>
            <p><strong>Description :</strong> {tache.description}</p>
            <p><strong>Statut :</strong> {tache.status}</p>
            <button onClick={() => setEditMode(true)} style={{ padding: "0.5rem 1.5rem", borderRadius: "4px", background: "#1976d2", color: "#fff", border: "none", fontWeight: "bold", marginRight: 8 }}>
              Modifier
            </button>
            <button onClick={handleDelete} style={{ padding: "0.5rem 1.5rem", borderRadius: "4px", background: "#dc3545", color: "#fff", border: "none", fontWeight: "bold" }}>
              Supprimer
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TaskDetail;
