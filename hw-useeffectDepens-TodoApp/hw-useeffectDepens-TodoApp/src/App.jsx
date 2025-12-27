import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [input, setInput] = useState(""); // lưu nội dung hiện tại của ô input

  // mảng các công việc
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [isEdit, setIsEdit] = useState(false); // cờ để biết có đang sửa cv kh
  const [editingId, setEditingId] = useState(null); // lưu id task đang sửa, setEditingId → dùng để đặt id khi bấm nút sửa.
  const [filter, setFilter] = useState("all"); // all, completed, uncompleted

  // lọc tasks dựa trên filter
  const filteredTasks = tasks.filter((task) => {
    if (filter === "all") return true;
    if (filter === "completed") return task.completed;
    if (filter === "uncompleted") return !task.completed;
    return true;
  });

  // sắp xếp tasks: uncompleted lên trước, trong mỗi nhóm sắp xếp theo abc
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (a.completed === b.completed) {
      return a.title.localeCompare(b.title);
    }
    return a.completed ? 1 : -1;
  });

  // fake api call
  useEffect(() => {
    // fetch("./tasks.json")
    //   .then((res) => res.json())
    //   .then((tasks) => setTasks(tasks));
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // đang sửa cv
    if (isEdit && editingId !== null) {
      const updatedTasks = tasks.map((task) =>
        task.id === editingId ? { ...task, title: input } : task
      );
      setTasks(updatedTasks);
      setIsEdit(false);
      setEditingId(null);
    }
    // thêm cv mới
    else {
      const newTask = {
        id: Date.now(),
        title: input,
        completed: false,
      };
      setTasks([...tasks, newTask]);
    }

    setInput(""); // delete input value after adding task
  };

  const deleteTask = (id) => {
    const filteredTask = tasks.filter((task) => task.id !== id); // create new array without deleted task
    setTasks(filteredTask);
  };

  const editTask = (task) => {
    setInput(task.title || "");
    setIsEdit(true);
    setEditingId(task.id); // lưu id task đang sửa
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map(
        (task) =>
          task.id === id ? { ...task, completed: !task.completed } : task
        // spread operater (... task):  copy toàn bộ các thuộc tính cũ của task (id, title, v.v...)
        // completed: !task.completed: chỉ thay đổi component thành giá trị ngược lại (true → false hoặc false → true)
      )
    );
  };

  return (
    <>
      <h2>To Do App</h2>
      <form action="" onSubmit={addTask}>
        <input
          type="text"
          placeholder="Input work..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">{isEdit ? "UPDATE" : "ADD"}</button>
      </form>

      <h1>List Task</h1>
      <ul>
        {sortedTasks.map((task) => (
          <li
            key={task.id}
            className={task.completed ? "text-decoration-line-through" : ""}
          >
            <input
              type="checkbox"
              checked={task.completed} // trạng thái checkbox đọc từ completed (state)
              onChange={() => toggleTask(task.id)}
            />
            {task.title}
            <button onClick={() => editTask(task)}>Edit</button>
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <div>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("uncompleted")}>Uncompleted</button>
      </div>
    </>
  );
}

export default App;
