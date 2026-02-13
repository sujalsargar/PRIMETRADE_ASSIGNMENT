const db = require("../config/db");

// CREATE TASK
exports.createTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    await db.query(
      "INSERT INTO tasks (title, description, user_id) VALUES (?, ?, ?)",
      [title, description, req.user.id]
    );

    res.status(201).json({ message: "Task created successfully" });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// GET TASKS (User sees own tasks)
exports.getTasks = async (req, res) => {
  try {
    const [tasks] = await db.query(
      "SELECT * FROM tasks WHERE user_id = ?",
      [req.user.id]
    );

    res.json(tasks);

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// DELETE TASK (Admin can delete any)
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM tasks WHERE id = ?", [id]);

    res.json({ message: "Task deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// UPDATE TASK
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    await db.query(
      "UPDATE tasks SET title = ?, description = ? WHERE id = ? AND user_id = ?",
      [title, description, id, req.user.id]
    );

    res.json({ message: "Task updated successfully" });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
