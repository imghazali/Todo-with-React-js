import "./app.css";
import React, { useState } from "react";
import { MdOutlineCheckCircle } from "react-icons/md";
import { TiDeleteOutline } from "react-icons/ti";

const App = () => {
  const [inputValue, setInputValue] = useState("");
  const [task, setTask] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() !== "") {
      setTask([...task, inputValue]);
      console.log(task);
      setInputValue("");
    }
  };

  const deleteHandler = (index) => {
    const updatedTasks = [...task];
    updatedTasks.splice(index,1);
    setTask(updatedTasks)
    console.log(task)
  };

  return (
    <>
      <section>
        <h1 className="todo-heading">Your Personalized Task</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter Your Task"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button className="submit-btn">Submit</button>
        </form>
      </section>
      <section className="list-items">
        {task.map((item, idx) => {
          return (
            <li className="list-item" key={idx}>
              {item}
              <div className="icons">
                <MdOutlineCheckCircle />
                <TiDeleteOutline onClick={() => deleteHandler(idx)} />
              </div>
            </li>
          );
        })}
      </section>
    </>
  );
};

export default App;
