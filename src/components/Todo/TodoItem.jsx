import React from "react";

const TodoItem = ({ task, toggleTask }) => (
  <li
    onClick={() => toggleTask(task.id)}
    style={{ textDecoration: task.completed ? "line-through" : "none" }}
  >
    {task.text} ({task.priority})
  </li>
);

export default TodoItem;