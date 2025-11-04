import React from "react";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";
import "./App.css";

const App = () => {
  return (
    <div className="app-container">
      <div className="todo-box">
        <h2 className="title">📝 ToDo App (Redux)</h2>
        <AddTask />
        <ListTask />
      </div>
    </div>
  );
};

export default App;
