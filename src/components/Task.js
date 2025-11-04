import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteTask, toggleTask, editTask } from "../redux/tasksSlice";

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  const handleSave = () => {
    if (newDesc.trim()) {
      dispatch(editTask({ id: task.id, newDescription: newDesc }));
      setEditMode(false);
    }
  };

  return (
    <div className={`task-item ${task.isDone ? "done" : ""}`}>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id))}
      />

      {editMode ? (
        <input
          type="text"
          value={newDesc}
          onChange={(e) => setNewDesc(e.target.value)}
        />
      ) : (
        <span>{task.description}</span>
      )}

      {editMode ? (
        <button onClick={handleSave}>Save</button>
      ) : (
        <button onClick={() => setEditMode(true)}>Edit</button>
      )}
      <button onClick={() => dispatch(deleteTask(task.id))}>Delete</button>
    </div>
  );
};

export default Task;
