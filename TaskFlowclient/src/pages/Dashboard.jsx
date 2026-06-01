import React, { useState, useEffect } from "react";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

const API_BASE = "http://localhost:5000/api";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Charger les tâches au montage
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_BASE}/tasks`);
        if (!response.ok) {
          throw new Error("Erreur lors de la récupération des tâches");
        }
        const data = await response.json();
        setTasks(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        setTasks([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const onAddTask = async (nouvelleTache) => {
    try {
      const response = await fetch(`${API_BASE}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: nouvelleTache.titre,
          description: nouvelleTache.description,
          status: nouvelleTache.statut
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Erreur lors de la création");
      }

      const task = await response.json();
      setTasks(prev => [task, ...prev]);
    } catch (err) {
      alert("Erreur : " + err.message);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "2rem auto", padding: "1rem" }}>
      <h2 style={{ textAlign: "center" }}>Tableau de bord</h2>
      {error && <p style={{ color: "#c00", textAlign: "center" }}>{error}</p>}
      <TaskForm onAddTask={onAddTask} />
      <div>
        {loading ? (
          <p style={{ color: "#888", textAlign: "center" }}>Chargement...</p>
        ) : tasks.length === 0 ? (
          <p style={{ color: "#888", textAlign: "center" }}>Aucune tâche pour le moment.</p>
        ) : (
          tasks.map(tache => (
            <TaskCard key={tache._id} tache={tache} onDelete={() => setTasks(prev => prev.filter(t => t._id !== tache._id))} />
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
