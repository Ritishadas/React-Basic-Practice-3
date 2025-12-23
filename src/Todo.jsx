import { useState } from 'react';

const Todo = () => {

  const [task, setTask] = useState("");      // single input
  const [tasks, setTasks] = useState([]);    // list of inputs

  // function to add task
  const addTask = () => {

    if (task.trim() === "") return; // if input is empty, do nothing

    setTasks([...tasks, task]); // old list + new item
    setTask("");                // clear input box
  };

  return (
    <div className="todo">
        <h2>To-do-List</h2>

        <input type="text" placeholder="Type any task..." onChange={(e) => setTask(e.target.value)}/>
        <button onClick={addTask}>Add</button>
        <ul>
            {tasks.map((t, index) => (
            <li key={index}>{t}</li>))}
        </ul>
    </div>
  );
};

export default Todo;
