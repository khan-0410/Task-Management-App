import { useEffect, useState } from "react";
import axios from "axios";

import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";

function App() {

  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {

    const response =
      await axios.get("http://127.0.0.1:5000/tasks");

    setTasks(response.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (

    <div
      style={{
        padding: "50px",
        maxWidth: "800px",
        margin: "auto"
      }}
    >

      <h1>
        Task Management Application
      </h1>

      <AddTask fetchTasks={fetchTasks} />

      <TaskList
        tasks={tasks}
        fetchTasks={fetchTasks}
      />

    </div>

  );
}

export default App;
