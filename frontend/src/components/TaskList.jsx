import axios from "axios";

function TaskList({ tasks, fetchTasks }) {

  const deleteTask = async (id) => {

    await axios.delete(
      `http://127.0.0.1:5000/tasks/${id}`
    );

    fetchTasks();
  };

  const completeTask = async (id) => {

    await axios.put(
      `http://127.0.0.1:5000/tasks/complete/${id}`
    );

    fetchTasks();
  };

 const editTask = async (task) => {

  alert("Edit function called");

  const newTitle = prompt(
    "Edit Task",
    task.title
  );

  if (!newTitle) return;

  console.log("Task ID:", task.id);
  console.log("New Title:", newTitle);

  await axios.put(
    `http://127.0.0.1:5000/tasks/${task.id}`,
    {
      title: newTitle
    }
  );

  fetchTasks();
};

  return (

    <div>

      {tasks.map((task) => (

        <div
          key={task.id}
          style={{
            background: "#FCE7F3",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "15px"
          }}
        >

          <h3>{task.title}</h3>

          <p>Status: {task.status}</p>

          <button
            onClick={() => editTask(task)}
            style={{
              marginRight: "10px"
            }}
          >
            Edit
          </button>

          <button
            onClick={() => completeTask(task.id)}
            style={{
              marginRight: "10px"
            }}
          >
            Complete
          </button>

          <button
            onClick={() => deleteTask(task.id)}
          >
            Delete
          </button>

        </div>

      ))}

    </div>

  );
}

export default TaskList;