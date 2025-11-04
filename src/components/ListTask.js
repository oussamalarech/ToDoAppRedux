import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setFilter } from "../redux/tasksSlice";
import Task from "./Task";

const ListTask = () => {
  const dispatch = useDispatch();
  const { list, filter } = useSelector((state) => state.tasks);

  const filteredList = list.filter((task) => {
    if (filter === "done") return task.isDone;
    if (filter === "not") return !task.isDone;
    return true;
  });

  return (
    <div>
      <div className="filters">
        <button
          onClick={() => dispatch(setFilter("all"))}
          style={{ background: filter === "all" ? "#7b2ff7" : "" }}
        >
          All
        </button>
        <button
          onClick={() => dispatch(setFilter("done"))}
          style={{ background: filter === "done" ? "#7b2ff7" : "" }}
        >
          Done
        </button>
        <button
          onClick={() => dispatch(setFilter("not"))}
          style={{ background: filter === "not" ? "#7b2ff7" : "" }}
        >
          Not Done
        </button>
      </div>

      {filteredList.length ? (
        filteredList.map((task) => <Task key={task.id} task={task} />)
      ) : (
        <p style={{ textAlign: "center", color: "#666" }}>No tasks yet</p>
      )}
    </div>
  );
};

export default ListTask;
