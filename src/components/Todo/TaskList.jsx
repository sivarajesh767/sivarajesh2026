import React from "react";
import TodoItem from "./TodoItem";

const TaskList = ({ tasks, toggleTask }) => (
  <ul>
    {tasks.map(task => (
      <TodoItem key={task.id} task={task} toggleTask={toggleTask} />
    ))}
  </ul>
);

export default TaskList;