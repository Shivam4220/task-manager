import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tasks, setTasks] = useState([]);

  const token = localStorage.getItem("token");

  const navigate = useNavigate();

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");

    alert("Logged out");

    navigate("/");
  };

  // Fetch Tasks
  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks/my-tasks", {
        headers: {
          authorization: `Bearer ${token}`,
        },
      });

      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Create Task
  const handleCreateTask = async (e) => {
    e.preventDefault();

    try {
      await API.post(
        "/tasks/create",
        {
          title,
          description,
        },
        {
          headers: {
            authorization: `Bearer ${token}`,
          },
        },
      );

      alert("Task Created");

      setTitle("");
      setDescription("");

      fetchTasks();
    } catch (error) {
      console.log(error);
      alert("Failed to create task");
    }
  };

  // Delete Task
  const handleDeleteTask = async (id) => {
    try {
      await API.delete(`/tasks/delete/${id}`, {
        headers: {
          authorization: `Bearer ${token}`,
        },
      });

      alert("Task Deleted");

      fetchTasks();
    } catch (error) {
      console.log(error);
      alert("Delete failed");
    }
  };

  // Toggle Complete
  const handleToggleComplete = async (task) => {
    try {
      await API.put(
        `/tasks/update/${task._id}`,
        {
          completed: !task.completed,
        },
        {
          headers: {
            authorization: `Bearer ${token}`,
          },
        },
      );

      fetchTasks();
    } catch (error) {
      console.log(error);
      alert("Update failed");
    }
  };

  return (
    <div className="container">
      <h1>Dashboard</h1>

      <button onClick={handleLogout}>Logout</button>

      <form onSubmit={handleCreateTask}>
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Task Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">Add Task</button>
      </form>

      <div>
        <h2>Your Tasks</h2>

        {tasks.length === 0 ? (
          <p>No tasks found</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task._id}
              style={{
                border: "1px solid white",
                padding: "10px",
                marginTop: "10px",
              }}
            >
              <h3
                style={{
                  textDecoration: task.completed ? "line-through" : "none",
                }}
              >
                {task.title}
              </h3>

              <p>{task.description}</p>

              <button onClick={() => handleToggleComplete(task)}>
                {task.completed ? "Mark Incomplete" : "Mark Complete"}
              </button>

              <button
                onClick={() => handleDeleteTask(task._id)}
                style={{ marginLeft: "10px" }}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;
