import { useState } from "react";
import axios from "axios";

function AddTask({ fetchTasks }) {

  const [title, setTitle] = useState("");

  const addTask = async () => {

    if (!title) return;

    await axios.post("http://127.0.0.1:5000/tasks", {
      title: title
    });

    setTitle("");

    fetchTasks();
  };

  return (
    <div style={styles.container}>

      <input
        type="text"
        placeholder="Enter Task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={addTask}>
        Add Task
      </button>

    </div>
  );
}

const styles = {
  container: {
    marginBottom: "20px"
  }
};

export default AddTask;