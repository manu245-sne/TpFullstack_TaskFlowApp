import Task from "../models/Task.js";

/**
 * Récupère toutes les tâches
 * GET /api/tasks
 */
export const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    console.error("Erreur lors de la récupération des tâches :", error);
    res.status(500).json({ message: "Erreur serveur lors de la récupération des tâches" });
  }
};

/**
 * Crée une nouvelle tâche
 * POST /api/tasks
 */
export const createTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    // Validation minimale
    if (!title || title.trim() === "") {
      return res.status(400).json({ message: "Le titre est requis" });
    }

    if (title.length > 100) {
      return res.status(400).json({ message: "Le titre ne doit pas dépasser 100 caractères" });
    }

    if (status && !["A faire", "En cours", "Termine"].includes(status)) {
      return res.status(400).json({ message: "Statut invalide" });
    }

    const newTask = new Task({
      title: title.trim(),
      description: description || "",
      status: status || "A faire"
    });

    await newTask.save();
    res.status(201).json(newTask);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: "Données invalides" });
    }
    res.status(500).json({ message: "Erreur serveur lors de la création de la tâche" });
  }
};

/**
 * Met à jour le statut d'une tâche
 * PUT /api/tasks/:id
 */
export const updateTaskStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validation du statut
    if (!status || !["A faire", "En cours", "Termine"].includes(status)) {
      return res.status(400).json({ message: "Statut invalide" });
    }

    const task = await Task.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Tâche non trouvée" });
    }

    res.status(200).json(task);
  } catch (error) {
    if (error.kind === "ObjectId") {
      return res.status(400).json({ message: "ID invalide" });
    }
    res.status(500).json({ message: "Erreur serveur lors de la mise à jour" });
  }
};

/**
 * Supprime une tâche
 * DELETE /api/tasks/:id
 */
export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({ message: "Tâche non trouvée" });
    }

    res.status(200).json({ message: "Tâche supprimée avec succès" });
  } catch (error) {
    if (error.kind === "ObjectId") {
      return res.status(400).json({ message: "ID invalide" });
    }
    res.status(500).json({ message: "Erreur serveur lors de la suppression" });
  }
};
